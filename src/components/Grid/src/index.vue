<template>
  <template v-if="props.pageOption">
    <div style="width:100%;height:100%;overflow: hidden;display: flex;flex-direction: column;">
      <div class="grid-from" v-if="props.pageOption.query" style="flex: 0 0 auto;">
        <Form :data="model" :query="props.pageOption.query" :options="props.pageOption.formConfig" @submit="onHandleQuery" >
          <template #button>
            <a-space>
              <Button code="search" @click="onHandleQuery" title="查询"></Button>
              <Button code="reset" @click="onHandleReset" title="重置"></Button>
            </a-space>
          </template>
        </Form>
      </div>
      <template v-if="props.pageOption.tableConfig" v-for="(value, index) in props.pageOption.tableConfig" :key="value">
        <div style="width:100%;overflow: hidden;flex: 1;">
          <template v-if="value.alert && toObject(value.alert).message">
            <a-alert v-bind="toObject(value.alert)"></a-alert>
          </template>
          <template v-if="value.slots">
            <a-space v-if="value.actions && value.actions.length > 0" style="padding:8px 15px;">
              <template v-for="(v, i) in value.actions" :key="i">
                <Button v-bind="v" :size="size"></Button>
              </template>
            </a-space>
            <component :is="value.slots" :ref="el => setTableRef(el, value.tabKey)"></component>
          </template>
          <template v-else>
            <Table v-if="value" :gridOption="value" :ref="el => setTableRef(el, value.tabKey)"></Table>
          </template>
        </div>
      </template>
      <template v-for="(value, name) in slots">
        <slot :name="name"></slot>
      </template>
    </div>
  </template>
</template>

<script setup>
import { ref, useAttrs, useSlots, defineExpose, computed, reactive } from 'vue'
import useStorage from '@/hooks/useStorage'
import { useVModel } from '@/hooks/useVModel'
import Form from '@/components/Form/src/index.vue'
import Table from '@/components/Table/src/index.vue'
import Button from '@/components/Button/src/index.vue'
import { toObject } from '@/utils/utils'

// 插槽
const slots = useSlots()

const saveStorage = useStorage()
const size = 'small' || saveStorage.getValue('size')

const tableRefs = ref({})

const props = defineProps({
  pageData: {
    type: [Object],
    required: false,
    default: reactive({})
  },
  pageOption: {
    type: [Object],
    required: true
  }
})

// 定义事件
const emit = defineEmits(['submit', 'update:pageData', 'onCheck'])
const model = useVModel(props, 'pageData', emit)

// 处理表单提交事件
function onHandleQuery(data) {
  Object.assign(unref(model), unref(data))
  const value = unref(tableRefs.value)
  Object.keys(value).forEach(key => {
    const v = unref(value[key])
    if(v && v.reload) {
      v.reload()
    }
  });
  emit('onCheck', data) // 触发 onCheck 事件
}

function onHandleReset(){
  const items = props.pageOption.formConfig.items
  items.map((item) => {
    unref(model)[item.prop] = null
  })
}

// 设置表格引用
function setTableRef(el, key) {
  // console.log(`el 是 Table 组件的实例:`, el, `键值:`, key)
  // el 代表 Table 组件的实例，通过 ref 回调函数传递进来
  // 我们将它存储在 tableRefs 对象中，以便父组件可以通过键值访问特定的 Table 实例
  if (el) {
    tableRefs.value[key] = el
  }
}

// 获取子组件对象
function getTable(key) {
  if(!key){
    throw new Error('key is not ')
  }
  return tableRefs.value[key]
}

function handleQuery(){
}

// 暴露方法给父组件
defineExpose({
  getTable,
  handleQuery
})
</script>
<style scoped>
  .grid-from{
    position: relative;
  }
  .grid-from::after{
    display: block;
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    border-bottom: 1px solid #f5f5f5;
  }
</style>
