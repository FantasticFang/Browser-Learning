## 一些运行时差异
#### 异步任务报错在node中会阻断主线程
```javascript
setInterval(() => {
  throw new Error('error')
}, 1000)

