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
    }
})

const formRef = ref(null)
const { validate } = useForm({ ref: formRef })
const formData = reactive(Object.assign({}, props.data))
const formOptions = {
    split: 6,
    items: [
        {
            label: () => '类型',
            prop: 'type',
            type: 'input',
            span: 24,
            options: {
                required: true
            }
        },
        {
            label: () => '键',
            prop: 'key',
            type: 'input',
            span: 24,
            options: {
                required: true
            }
        },
        {
            label: () => '值',
            prop: 'value',
            type: 'input',
            span: 24
        },
        {
            label: () => '备注',
            prop: 'remark',
            type: 'input',
            span: 24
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
