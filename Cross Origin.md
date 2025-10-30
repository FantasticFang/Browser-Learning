## Cross Origin
#### 浏览器跨域与cookie的一些机制
- Access-Control-Allow-Credentials: true 和 access-control-allow-headers: * 不能共存
- Access-Control-Allow-Credentials: true 和 access-control-allow-headers: https://example.com 可以共存
- script标签，添加anonymous，标识不带cookie
