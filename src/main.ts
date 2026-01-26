// 引入系统文件
import './assets/main.css'
import { createApp } from 'vue'
import Andt from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'
import App from './App.vue'
// @ts-ignore
import { router } from './router'

// 注册组件
// @ts-ignore
import setupComponents from '@/components'

const app = createApp(App)
app.use(Andt)
app.use(router)
setupComponents(app)
app.mount('#app')
