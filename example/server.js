const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');

const https = require('https');
const fs = require('fs');
const path = require('path');

const app = express();
const port = 443; // HTTPS 默认端口 443（需管理员权限，也可改用 8443）

app.use(
  '/api',
  createProxyMiddleware({
    target: 'https://xcx-lingdong.biz.weibo.com', // 目标服务器地址
    changeOrigin: true,
    on: {
      // 代理请求发出前
      proxyReq: (proxyReq, req, res) => {
        console.log('[Proxy Request]', {
          method: req.method,
          originalUrl: req.originalUrl,
          target: proxyReq.path,
          headers: proxyReq.getHeaders()
        });
  
        // 如果需要记录请求体（仅适用于非streaming请求）
        if (req.body) {
          console.log('[Request Body]', req.body);
        }
      },
      // 收到代理响应后
      proxyRes: (proxyRes, req, res) => {
        console.log('[Proxy Response]', {
          statusCode: proxyRes.statusCode,
          headers: proxyRes.headers
        });
      },
      // 代理错误
      error: (err, req, res) => {
        console.error('[Proxy Error]', err);
      }
    }
  })
)

// 配置静态资源目录（假设静态文件在 "public" 文件夹下）
app.use(express.static(path.join(__dirname, 'html')));

// 读取 SSL 证书
const options = {
  key: fs.readFileSync('./assets/key.pem'),
  cert: fs.readFileSync('./assets/cert.pem')
};

// 创建 HTTPS 服务器
https.createServer(options, app).listen(port, () => {
  console.log(`HTTPS 服务运行在 https://localhost:${port}`);
});