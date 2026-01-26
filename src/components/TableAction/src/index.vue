<template>
  <a-space v-if="props.show" :size="size">
    <template v-if="actonsButtons.length"> 
      <template v-for="(v,name) in actonsButtons">
        <component :is="v"></component> 
      </template> 
    </template>
</a-space>
</template>
<script lang="ts" setup>
import { ref, reactive, h, resolveComponent, computed } from "vue"
// @ts-ignore
import { showModal } from '@/hooks/useModal'
import ModalConfirmDelete from "@/components/Modal/src/confirmDelete.vue"
// @ts-ignore
import{ handleDownloadBlob } from '@/hooks/useDownload'

// const saveStorage = useStorage()
const size = 'small'

// 接收父层传递对象
const props = defineProps({
  permission: {
    type: Object,
    required: false
  },
  disabled: {
    type: [Boolean, Function],
    default: false
  },
  loading: {
    type: [Boolean, Function],
    default: false
  },
  show: {
    type: [Boolean, Function],
    default: true
  },
  actions: {
    type: Array,
    required: false,
    default: []
  },
  buttonTextShow: {
    type: Boolean,
    required: false,
    default: true
  },
  row: {
    type: Object,
    required: true
  },
  onView: {
    type: Function,
    required: false,
    default: function() {
      return Promise.resolve()
    }
  },
  onEdit: {
    type: Function,
    required: false,
    default: function() {
      return Promise.resolve()
    }
  },
  onSave: {
    type: Function,
    required: false,
    default: function() {
      return Promise.resolve()
    }
  },
  onRemove: {
    type: Function,
    required: false,
    default: function() {
      return Promise.resolve()
    }
  }
})
// 创建统一的onClick处理器
const createOnClickHandler = (originalOnClick: Function | undefined) => {
  return function() {
    if(originalOnClick){
      return originalOnClick(props.row)
    }
    return Promise.resolve(props.row)
  }
}

// 固定按钮组件
const actionsButonsFlex = computed(() => {
  const buttons: any = []
  if(props.permission?.view){
    buttons.push({
      title: '查看',
      options: {
        disabled: typeof props.disabled=='function' ? !!props.disabled(props.row)['view'] : !!props.disabled,
        icon: 'view'
      },
      onClick: createOnClickHandler(handleOnView)
    })
  } 
  if(props.permission?.edit){
    buttons.push({
      title: '编辑',
      options: {
        disabled(){
          return typeof props.disabled=='function' ? !!props.disabled(props.row)['edit'] : !!props.disabled
        },
        icon: 'edit'
      },
      onClick: createOnClickHandler(handleOnEdit)
    })
  } 
  if(props.permission?.remove){
    buttons.push({
      title: '删除',
      code: 'remove',
      options: {
        disabled(){
          return typeof props.disabled=='function' ? !!props.disabled(props.row)['remove'] : !!props.disabled
        }
      },
      onClick: createOnClickHandler(handleOnRemove)
    })
  }
  return buttons
})

// 动态按钮
const dyButtons = computed(() => {
  const buttons: any = []
  props.actions.map((srcItem: any) => {
    const item = { ...srcItem }
    item.title = props.buttonTextShow ? item.title : ''
    if(item.code === 'download'){
      const options = item.options
      item.onClick = createOnClickHandler(() => {
        return options.api({
          row: props.row,
          config: { method: 'get', responseType: 'blob', responseCall: (resp: any) => {
            return resp
          }}
        }).then((resp: any) => {
          return handleDownloadBlob(resp)
        })
      })
    } else {
      item.onClick = createOnClickHandler(item.onClick)
    }
    buttons.push(item)
  })
  return buttons
})

// 动态创建组件
const actonsButtons = computed(() => {
  const buttons: any = []
  // icon: h(DownloadOutlined),
  const defButton = {
    size,
    loading: props.loading,
  }

  unref(dyButtons).map((item: any) => {
    const fn = () => h(resolveComponent('c-button'), {
      ...defButton,
      ...item
    }, () => []) // 修改：将插槽值改为函数形式
    buttons.push(fn)
  })
  
  unref(actionsButonsFlex).map((item: any) => {
    const fn = () => h(resolveComponent('c-button'), {
      ...defButton,
      ...item
    }, () => []) // 修改：将插槽值改为函数形式
    buttons.push(fn)
  })
  return buttons
})

function handleOnView(){
  if(props.onView){
    return props.onView(props.row)
  }
}
function handleOnEdit(){
  if(props.onEdit){
    return props.onEdit(props.row)
  }
}

function handleOnRemove(){
  if(props.onRemove){
    return showModal(
      ModalConfirmDelete,
      {
        data: [props.row]
      },
      {
        status: 'confirm',
        width: 460,
        height: 60,
        maskClosable: true
      }
    ).then(() => {
      return props.onRemove(props.row)
    })
  }
}

function callFn(com: any){
  return () => com
}
</script>