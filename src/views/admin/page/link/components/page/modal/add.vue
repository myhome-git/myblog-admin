<template>
    <c-form :options="formOptions" :data="formData" ref="formRef"></c-form>
</template>
<script setup>
import { reactive, ref, unref } from "vue"
import api from "../api"
import { initModal } from '@/hooks/useModal'
import useForm from '@/hooks/useForm'

const props = defineProps({
    status: {
        type: String,
        required: false,
        default: 'add'
    },
    data: {
        type: Object,
        required: false
    },
    dataSource: {
        type: Object,
        required: true
    }
})

const dataSource = reactive(props.dataSource)
const formRef = ref(null)
const { validate } = useForm({ ref: formRef })
const formData = reactive(Object.assign({}, props.data))
const formOptions = {
    split: 6,
    items: [
        {
            label: () => '名称',
            prop: 'name',
            type: 'input',
            options: {
                required: true
            }
        },
        {
            label: () => '地址',
            prop: 'link_url',
            type: 'input',
            options: {
                required: true
            }
        },
        {
            label: () => '打开方式',
            prop: 'target',
            type: 'select',
            options: {
                required: true,
                list: () => dataSource.winOpenTarget
            }
        },
        {
            label: () => '排序',
            prop: 'sort',
            type: 'input'
        },
    ]
}

initModal({
  confirmDisabled() {
    return false
  },
  confirm() {
    const method = props.status == 'add' ? 'insert' : 'update'
    return validate().then(() => {
        return api[method]({ data: formData})
    })
  }
})
</script>
<style scoped>
.tishi-info {
    margin-bottom: 4px;
}
</style>
