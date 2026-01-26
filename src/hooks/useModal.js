import Modal from '@/components/Modal/src/index.vue'
import { getCurrentInstance, reactive, defineComponent, h, shallowRef } from 'vue'

// 存储所有动态模态框的仓库
const modalStore = reactive({
  modals: []
})

// 存储通过 initModal 注册的配置
const modalConfigs = reactive({})

// 动态应用组件，用于渲染所有模态框
export const dynamicApp = defineComponent({
  name: 'DynamicApp',
  components: { Modal },
  setup() {
    return () => {
      return modalStore.modals.map((modalItem, index) => {
        const modalConf = modalConfigs[modalItem.name]
        // 创建响应式的模态框配置
        const modalConfig = reactive({
          ...modalConf,
          ...modalItem.config,
          open: modalItem.config.modelValue,
          // 处理模态框关闭事件
          'onUpdate:open': (val) => {
            modalItem.config.modelValue = val
            if (!val) {
              // 模态框关闭时从存储中移除
              modalStore.modals.splice(index, 1)
              // 清理配置
              delete modalConfigs[modalItem.name]
              // modalConfigs.delete(modalItem.name)
              // modalItem.reject({ type: 'cancel' })
              return Promise.reject
            }
          },
          // 处理确认事件
          handleClickOK: async(e) => {
            const config = modalConfigs[modalItem.name]
            if (config && config.confirm) {
              return config.confirm(e).then((data) => {
                modalItem.resolve(data)
                return data
              })
            }
            return Promise.resolve
          },
          // 处理取消事件
          handleClickCancel: (e) => {
            const config = modalConfigs[modalItem.name]
            if (config && config.cancel) {
              return config.cancel(e)
            }
            return Promise.reject
          }
        })

        return h(
          Modal,
          {
            key: modalItem.name,
            ...modalConfig
          },
          {
            // 插槽，渲染传入的组件
            default: () => {
              return h(modalItem.component, {
                ...modalItem.props,
                status: modalConfig.status,
                // 传递 fullscreen 和 confirmDisabled 等配置
                fullscreen: modalItem.fullscreen,
                ...modalConfigs[modalItem.name]
              })
            }
          }
        )
      })
    }
  }
})

// 生成唯一的模态框名称
function generateModalName() {
  return `${Date.now()}.${Math.floor(Math.random() * 1000000)}`
}

/**
 * 显示模态框
 * @param {Object} component - 要在模态框中显示的组件
 * @param {Object} props - 传递给组件的属性
 * @param {Object} modalConfig - 模态框配置
 * @param {Object} slots - 插槽配置
 * @returns {Object} 包含模态框操作方法的对象
 */
export function showModal(component, props = {}, modalConfig = {}, slots = {}) {
  const modalName = generateModalName()

  // 默认模态框配置
  const config = reactive({
    modelValue: true,
    ...props,
    ...modalConfig
  })

  // 创建 Promise 以支持 then/catch/finally 方法
  const promise = new Promise((resolve, reject) => {
    modalStore.modals.push({
      name: modalName,
      component: shallowRef(component),
      props,
      config,
      resolve,
      reject,
      slots,
      // 特殊配置
      fullscreen: modalConfig.fullscreen
    })
  })
  // return promise

  return {
    name: modalName,
    // 移除模态框的方法
    removeModal: () => removeModal(modalName),
    // Promise 方法
    then: promise.then.bind(promise),
    catch: promise.catch.bind(promise),
    finally: promise.finally.bind(promise)
  }
}

/**
 * 移除指定的模态框
 * @param {string} modalName - 模态框名称
 */
export function removeModal(modalName) {
  const modalIndex = modalStore.modals.findIndex(item => item.name === modalName)
  if (modalIndex !== -1) {
    const modal = modalStore.modals[modalIndex]
    // 设置 modelValue 为 false 触发关闭
    modal.config.modelValue = false
    // 从数组中移除
    modalStore.modals.splice(modalIndex, 1)
    // 清理配置
    delete modalConfigs[modalName]
    // modalConfigs.delete(modalName)
  }
}

/**
 * 初始化模态框配置
 * @param {Object} config - 配置对象
 */
export function initModal(config) {
  const instance = getCurrentInstance()
  // 将配置存储到 modalConfigs 中，使用父组件的名称作为 key
  if (instance && instance.parent) {
    // 查找父组件在 modalStore 中的对应项

    // 遍历 modalStore 查找匹配的组件
    for (const modalItem of modalStore.modals) {
      modalConfigs[modalItem.name] = config
      // modalConfigs.set(modalItem.name, config)
    }
  }
}

// HMR 支持
if (import.meta.hot) {
  import.meta.hot.on('vite:beforeUpdate', (data = {}) => {
    if (data.updates) {
      // eslint-disable-next-line no-underscore-dangle
      const modalPaths = modalStore.modals.map(item => item.component.__file?.split('/src')[1])
      const updatedModals = data.updates.filter(item => modalPaths.includes(item.path?.split('/src')[1]))
      if (updatedModals.length) {
        location.reload()
      }
    }
  })
}
