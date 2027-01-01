import Vue from 'vue'
import App from './App.vue'
import router from './router'
// 引入 ElementUI
import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';
// 引入axios
import axios from 'axios'

Vue.config.productionTip = false
Vue.use(ElementUI); // 使用 ElementUI
// 默认请求前端请求路径 /api 对应后端 8081
axios.defaults.baseURL = '/api'
// 挂载到Vue原型，所有组件可以 this.$axios 调用
Vue.prototype.$axios = axios

new Vue({
  router,
  render: h => h(App)
}).$mount('#app')
  