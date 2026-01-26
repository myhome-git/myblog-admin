<template>
  <!-- :label-col="{ span: 24 }" :wrapper-col="{ span: 24 }" -->
  <a-form ref="formRef" :model="model" 
    :size="size" 
    :rules="rules" 
    style="width:calc(100% - 10px);padding: 8px 15px;"
    layout="vertical" autocomplete="off">
    <a-row :gutter="[16, 0]" type="flex" :align="'bottom'">
      <a-col :span="toObject(item.span) || aFormItemSpan" v-for="item in props.options.items">
        <!-- {{ JSON.stringify(!!toObject(toObject(item.options).pressEnter)) }} -->
        <a-form-item :name="item.prop" :label="toObject(item.label)" :style="item.style" :key="item.prop">
          <!--input-->
          <a-input v-if="item.type=='input'" v-model:value="model[item.prop]" v-bind="item.options" @pressEnter="handlePressEnter(item)" />
          <!--search-->
          <a-input-search v-if="item.type=='search'" v-model:value="model[item.prop]" v-bind="item.options" enter-button @pressEnter="handleSubmit" @search="handleSubmit" />
          <!--select-->
          <Select v-if="item.type=='select'" style="width:100%;" v-model:value="model[item.prop]" v-bind="item.options" :options="toObject(toObject(item.options).list) || []">
          </Select>
          <a-radio-group v-if="item.type=='radio'" v-model:value="model[item.prop]" v-bind="item.options" :name="model[item.prop]">
            <template v-for="radioItem of item.options.items">
              <a-radio :value="radioItem.value">{{ radioItem.label }}</a-radio>
            </template>
          </a-radio-group>
          <MarkdownEditor v-if="item.type=='content'"
            v-bind="item.options"
            v-model:field="item.prop"
            v-model:value="model[item.prop]"
            @change="handleMarkDownValueChange"
            :height="item.height || `300px`" />
          <template v-if="item.type=='slot' || item.type=='slots'">
            <component :is="item.options"></component> 
          </template>
        </a-form-item>
      </a-col>
      <a-col :span="aFormItemSpan" v-if="props.query">
        <a-form-item>
          <slot name="button">默认按钮</slot>
        </a-form-item>
      </a-col>
    </a-row>
  </a-form>
</template>

<script setup>
import { computed, reactive, ref, unref, defineEmits, onMounted, onUnmounted } from 'vue';
import useStorage from '@/hooks/useStorage'
import { useVModel } from '@/hooks/useVModel'
import { debounce } from '@/utils/utils'
import Select from "@/components/Select.vue"
import MarkdownEditor from "@/components/MarkdownEditor.vue"

const saveStorage = useStorage()
const size = saveStorage.getValue('size')

const props = defineProps({
  formRef: {
    type: Object,
    required: false,
    default: ref(null)
  },
  query: {
    type: Boolean,
    required: false,
    default: false
  },
  options: {
    type: Object,
    required: true,
    default: {
      items: []
    }
  },
  data: {
    type: Object,
    required: false,
    default: {}
  }
});

// 定义事件
const emit = defineEmits(['submit', 'update:data'])
const model = useVModel(props, 'data', emit)

props.options.items.map((item) => {
  if(!item.options){
    Object.assign(item, {
      options: props.options
    })
  }
  if(item.options.disabled!==undefined){
    item.options.disabled = !!toObject(toObject(item.options).disabled)
  }
  return item
})

const rules = computed(() =>{
  const tempRules = {}
  props.options.items.forEach((item) => {
    if(toObject(toObject(item.options).required)){
      tempRules[item.prop] = [{ 
        required: true, 
        message: `${toObject(item.label)}不能为空`
      }]
    }
  })
  return tempRules
})

const formRef = props.formRef || ref(null)
const aFormItemSpan = ref(24)

// setTimeout(() => {
//   console.log(unref(formRef))
// },5000)

// 添加窗口大小监听函数
const debounceUpdateSpan = debounce(() => {
  if(!unref(formRef)?.$el){
    throw new Error('element is not')
  }
  const formElement = unref(formRef)?.$el
  const containerWidth = formElement.offsetWidth
  // console.log(containerWidth)
  let span = 12
  if (containerWidth < 600) {
    span = 24;  // 超小屏设备每行显示一个表单项
  } else if (containerWidth < 768) {
    span = 12;  // 超小屏设备每行显示一个表单项
  } else if (containerWidth < 1024) {
    span = 12;   // 大屏设备每行显示三个表单项
  } else if (containerWidth < 1920) {
    span = 8;   // 大屏设备每行显示三个表单项
  } else {
    span = 6;   // 超大屏设备每行显示四个表单项
  }
  aFormItemSpan.value = span
}, 100)

onMounted(() => {
  debounceUpdateSpan(); // 初始化时设置span值
  window.addEventListener('resize', debounceUpdateSpan); // 监听窗口大小变化
})

onUnmounted(() => {
  window.removeEventListener('resize', debounceUpdateSpan); // 组件卸载时移除监听
})

// 获取表单实例
function getForm() {
  return unref(formRef)
}

function toObject(obj){
  if(typeof obj == 'function'){
    return obj()
  }
  return unref(obj)
}

// 定义防抖定时器
let debounceTimer = null;

function handlePressEnter(item) {
  debounce(handleSubmit())
}

function handleSubmit() {
  const newValue = {}
  Object.keys(unref(model))
    .filter((item) => model[item]!==undefined && model[item]!==null)
    .forEach((item) => newValue[item] = model[item])
  emit('submit', newValue)
}

function handleMarkDownValueChange(params){
  debounce(handleSetFormValue({ field: 'markdownValue', value: params.value}))
}

function handleSetFormValue({ field, value}){
  unref(model)[field] = value
}

defineExpose({ formRef, handleSubmit, validate: getForm()?.validate, clearValidate: getForm()?.clearValidate })
</script>

<style scoped>
:deep(.ant-form-item){
  margin-bottom: 10px;
  min-width:200px;
}
:deep(.ant-form-item-label){
  padding: 0;
}
</style>
