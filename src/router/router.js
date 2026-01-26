  // import { getObjectByKey } from '@/utils/utils'
  const components = import.meta.glob('@/views/**/*.vue')
  // console.log(components)

  // console.log(newResultRouter, router)
  export function updateRouterRource(list, parentPath = '') {
    list.forEach((element) => {
      try {
        // 补全路由路径
        if (parentPath) {
          if (!element.path.startsWith('/')) {
            element.path = `/${element.path}`
          }
          element.path = `${parentPath}${element.path}`
          element.path = `${element.path}`.replace(/\/+$/, '')
        }

        /**
         * 修正错误
         * 如果出现两个一样的name名，那么就会报错，我们先用其它字段代替
         */
        // eslint-disable-next-line no-underscore-dangle
        element.__name = element.name
        delete element.name
        // console.log(`路由路径：`, element.path);
        // console.log(`路由是否存在source`, element.source !== undefined);
        if (element.source) {
          const componentPath = `/src/views${element.source}`
          // console.log(`路由组件地址：`, componentPath);
          const tempComponent = components[componentPath]
          if (tempComponent) {
            element.component = tempComponent
          } else {
            console.error('未找到组件', componentPath)
          }
        }
        if (element.children) {
          updateRouterRource(element.children, element.path)
        }
      } catch {
        debugger
      }
    })
    return list
  }