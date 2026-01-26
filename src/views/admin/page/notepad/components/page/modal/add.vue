<template>
    <c-form :options="formOptions" :data="formData" ref="formRef"></c-form>
</template>
<script setup>
import { reactive, ref, unref } from "vue"
import api from "../api"
import { initModal } from '@/hooks/useModal'
import useForm from '@/hooks/useForm'
import { getKey, handleEncodemultiple } from "@/utils/utils"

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
            label: () => '内容',
            prop: 'content',
            type: 'content',
            span: 24,
            height: 'calc(100vh - 180px)',
            options: {
                required: true
            }
        }
    ]
}

initModal({
  confirmDisabled() {
    return false
  },
  confirm() {
    const method = props.status == 'add' ? 'insert' : 'update'
    formData.content = formData.markdownValue
    return validate().then(() => {
        let sendForm = JSON.parse(JSON.stringify(formData))
        delete sendForm.markdownValue
        sendForm.key = getKey()
        sendForm = handleEncodemultiple(sendForm, sendForm.key, ["content"])
        return api[method]({ data: sendForm})
    })
  }
})
</script>
<style scoped>
.tishi-info {
    margin-bottom: 4px;
}
</style>
