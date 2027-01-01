const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  devServer:{
    port: 80,   // 前端启动端口为 80  浏览器默认端口就是80 可以省略不写了。 前端端口号！
    proxy:{   // 代理 
      '/api':{  // 隐藏后端真实端口，需要在 main.js 中定义好
          target: 'http://localhost:8081',    // 后端服务端口号（Java代码部署服务器后启动的端口号）
          changeOrigin: true, // 开启跨域
          pathRewrite: {
            // 路径重写：
            '^/api': ''
          }
      }
    }
  }
})
