import routerConfigIndex from './index.json'
import routerConfigAdmin from './index_admin.json'
import routesConfigApp from './index_app.json'
import { updateRouterRource } from './router'
// @ts-ignore
import useStorage from '@/hooks/useStorage'
import { createRouter, createWebHistory } from 'vue-router'
import api from './api'

const conf = [...routerConfigIndex, ...routerConfigAdmin, ...routesConfigApp]
const routesConf = updateRouterRource(conf, '')
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routesConf,
})

// 初始化动态路由添加标志
router.hasDynamicAddedRoutes = false

// 动态添加菜单的逻辑应放在路由守卫中，避免顶层 await
router.beforeEach(async(to, from, next) => {
  const saveStorage = useStorage()
  const token = saveStorage.getValue('token')

  if (token && !router.hasDynamicAddedRoutes) {
    try {
      const routeAPI = await api.menu({ data: { pCode: 'SYSTEM_BLOG_MENU' } })
      const menu = (routeAPI || []).map((item) => ({
        path: item.router,
        name: item.name || item.title,
        source: `${item.source}/index.vue`,
        icon: item.iconName,
        visible: item.visible,
      }))
      routesConf.map((item) => {
        // eslint-disable-next-line no-underscore-dangle
        if(item.path === '/admin'){
          // eslint-disable-next-line no-underscore-dangle
          item.name = item.title
          item.children.push(...menu)
          // item.children.map((i) => {
          //   // eslint-disable-next-line no-underscore-dangle
          //   i.name = i.__name = i.__name || i.title
          //   return i
          // })
        }
      })
      const menuRouter = updateRouterRource(routesConf, '')
      // 动态添加子路由
      menuRouter.forEach((route) => {
        router.addRoute(route)
      })

      router.hasDynamicAddedRoutes = true
      // 重新导航到目标路由，触发新路由匹配
      return next(to)
    } catch (error) {
      console.error('加载动态菜单失败:', error)
      // 加载失败时跳转到首页避免404
      return next('/')
    }
  }

  next()
})
// 修改导出方式：使用具名导出 router
export { router }