<template>
  <a-button
    v-if="toObject(defaultOptions.visible)"
    :type="defaultOptions.type"
    :size="defaultOptions.size"
    :ghost="defaultOptions.ghost"
    :danger="defaultOptions.danger"
    :title="defaultOptions.title"
    :loading="defaultOptions.loading"
    :disabled="toObject(defaultOptions.disabled)"
    @click="props.onClick">
    <component v-if="typeof buttonIcon === 'function' " :is="buttonIcon"></component>
    <template v-if="props.title">
      <span>{{ props.title }}</span>
    </template>
    <template v-else>
      <slot></slot>
    </template>
  </a-button>
</template>

<script setup>
import { useSlots, reactive, computed, unref } from 'vue'
import { getType, toObject } from '@/utils/utils'
import { 
  PlusOutlined, 
  EditOutlined, 
  EyeOutlined, 
  DeleteOutlined, 
  CloseOutlined, 
  FullscreenOutlined,
  UploadOutlined,
  DownloadOutlined,
  SearchOutlined,
  RollbackOutlined,
  SettingOutlined
} from '@ant-design/icons-vue'

// 接收插槽
const slots = useSlots()

// 接收父层数据
const props = defineProps({
  title: {
    type: String,
    required: false,
    default: ''
  },
  code: {
    type: String,
    required: false
  },
  options: {
    type: [Object, Function],
    required: false,
    default: {}
  },
  onClick: {
    type: Function,
    required: false,
    default: () => {}
  }
})

const defaultConf = {
  type: 'primary',
  size: 'default',
  ghost: true,
  danger: false,
  visible: true,
  disabled: false,
  loading: false,
  icon: undefined,
}
const defaultOptions = computed(() => {
  const newValue = Object.assign({}, defaultConf, props.options)
  if(props.code == 'remove'){
    newValue.danger = true
  }
  return newValue
})

const buttonIconOptions = {
  view: EyeOutlined,
  add: PlusOutlined,
  edit: EditOutlined,
  delete: DeleteOutlined,
  remove: DeleteOutlined,
  close: CloseOutlined,
  fullscreen: FullscreenOutlined,
  upload: UploadOutlined,
  import: UploadOutlined,
  download: DownloadOutlined,
  search: SearchOutlined,
  reset: RollbackOutlined,
  set: SettingOutlined
}

const buttonIcon = computed(() => {
  const ops = unref(defaultOptions)
  if(ops.icon){
    if(getType(ops.icon) === 'string'){
      return buttonIconOptions[ops.icon]
    } else if(getType(ops.icon) === 'object'){
      return ops.icon
    }
  }else if(props.code){
    return buttonIconOptions[props.code]
  }
})

</script>