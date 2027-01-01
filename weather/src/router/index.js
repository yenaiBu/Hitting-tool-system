import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  },
  {
    path: '/mytest',
    name: 'mytest',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "mytest" */ '../views/TestView.vue')
  },
  {
    path: '/weather',
    name: 'weather',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "weather" */ '../views/WeatherView.vue')
  },
  {
    path: '/workerquote',
    name: 'workerquote',
    component: () => import(/* webpackChunkName: "workerquote" */ '../views/WorkerQuoteView.vue')
  },
  {
    path: '/networkhot',
    name: 'networkhot',
    component: () => import(/* webpackChunkName: "networkhot" */ '../views/NetworkHotView.vue')
  },
  {
    path: '/favorites',
    name: 'favorites',
    component: () => import(/* webpackChunkName: "favorites" */ '../views/FavoritesView.vue')
  },
  {
    path: '/memo',
    name: 'memo',
    component: () => import(/* webpackChunkName: "memo" */ '../views/MemoView.vue')
  },
  {
    path: '/food',
    name: 'food',
    component: () => import(/* webpackChunkName: "food" */ '../views/FoodView.vue')
  },

]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

// 全局静默处理 NavigationDuplicated / NavigationCancelled：避免重复跳转或被新跳转中断时报错
const originalPush = VueRouter.prototype.push
const originalReplace = VueRouter.prototype.replace
const ignoreNavErrors = ['NavigationDuplicated', 'NavigationCancelled']
VueRouter.prototype.push = function push(location) {
  return originalPush.call(this, location).catch(err => {
    if (!ignoreNavErrors.includes(err.name)) throw err
  })
}
VueRouter.prototype.replace = function replace(location) {
  return originalReplace.call(this, location).catch(err => {
    if (!ignoreNavErrors.includes(err.name)) throw err
  })
}

export default router
