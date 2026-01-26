<template>
    <template v-if="show">
        <c-form :options="formOptions" :data="formData" ref="formRef"></c-form>
    </template>
</template>
<script setup>
import { reactive, ref, unref } from "vue"
import api from "./api"
import { initModal } from '@/hooks/useModal'
import useForm from '@/hooks/useForm'
import { getKey, handleEncodemultiple, handleDecodemultiple } from "@/utils/utils"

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
        required: false,
        default: {}
    },
    canEdit: {
        type: Boolean,
        required: false,
        default: true
    }
})
const show = ref(false)
const dataSource = props.dataSource
const formRef = ref(null)
const { validate } = useForm({ ref: formRef })
const formData = ref({
    readTop: '0'
})
const formOptions = {
    split: 6,
    items: [
        {
            label: () => '分类',
            prop: 'classId',
            type: 'select',
            span: 24,
            options: {
                list: () => dataSource.class
            }
        },
        {
            label: () => '标题',
            prop: 'title',
            type: 'input',
            span: 24
        },
        {
            label: () => '标签',
            prop: 'tags',
            type: 'input',
            span: 12
        },
        {
            label: () => '是否置顶',
            prop: 'readTop',
            type: 'radio',
            span: 12,
            options: {
                items: [
                    { label: '是', value: '1' },
                    { label: '否', value: '0' }
                ]
            }
        },
        {
            label: () => '内容',
            prop: 'content',
            type: 'content',
            height: '500px',
            span: 24
        },
    ]
}

onMounted(() => {
    nextTick(() => {
        if(props.status === 'edit'){
            api.detail({ data: { id: props.data.id}}).then((res) => {
                const data = res
                formData.value = handleDecodemultiple(data, data.key, ['title','content'])
                show.value = true
            })
        }else if(props.status === 'add'){
            show.value = true
        }
    })
})

initModal({
  confirmDisabled() {
    return false
  },
  confirm() {
    const method = props.status == 'add' ? 'insert' : 'update'
    formData.value.content = formData.value.markdownValue
    return validate().then(() => {
        let sendForm = JSON.parse(JSON.stringify(formData.value))
        delete sendForm.markdownValue
        sendForm.key = getKey()
        sendForm.jianshu = sendForm.content.substring(0, 100)
        sendForm = handleEncodemultiple(sendForm, sendForm.key, ['title', 'content', 'jianshu'])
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
