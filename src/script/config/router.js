/**
 * Vue router
 */

import Vue from 'vue'
import VueRouter from 'vue-router'
import menu from '@/script/config/menu'
import {
  getToken
} from '@/script/util/token'
import BusinessLayout from '@/vue/layout'

Vue.use(VueRouter)

const routes = [{
  path: '/',
  name: 'BusinessLayout',
  redirect: menu[0],
  component: BusinessLayout,
  children: menu
}, {
  path: '/login',
  name: 'Login',
  component: () => import('@/vue/login')
}, ]

const router = new VueRouter({
  routes
})

router.beforeEach((to, from, next) => {
  if (to.name !== 'Login' && !getToken()) { // 未登录
    next({
      name: 'Login'
    })
    return
  }

  if (to.matched && to.matched.length > 0) { // 正常
    next()
    return
  }

  const multiSlashRegex = /\/\/+/i
  let path = to.path
  if (path.search(multiSlashRegex) >= 0) { // 双斜杠去重
    path = path.replace(multiSlashRegex, '/')
    next(path)
    return
  }

  next({
    name: 'BusinessLayout'
  }) // 404
})

// 同URL跳转的问题
const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location) {
  return originalPush.call(this, location).catch(err => err)
}

export default router