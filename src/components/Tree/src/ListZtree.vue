<template>
    <Ztree ref="refChild" :treeSetting="treeSetting" :treeNodes="treeNodes" :type="type" :treeUUID="treeUUID"
        @onCheck="handleCheck" @onClick="handleClick" @onDestroy="handleDestroy" @onDrop="handleDrop"
        @handleTreeNodeRemove="handleTreeNodeRemove" @onExpand="handleExpand">
    </Ztree>
</template>
<script lang="ts" setup>
import { ref, onMounted, nextTick } from "vue";
import Ztree from "./index.vue";

const props = defineProps({
    treeUUID: String,
    type: {
        type: String,  //普通、复选(check)、单选(radio)
        required: false
    },
    treeSetting: {
        type: Object,
        required: false
    },
    treeNodes: {
        type: Array,
        required: false
    }
});
const emit = defineEmits(["onExpand", "onClick", "onCheck", "onDestroy", "onDrop"]);

const refChild = ref(null);


const handleExpand = (event: MouseEvent, treeNode: any) => {
    emit("onExpand", event, treeNode);
}
const handleClick = (event: MouseEvent, treeNode: any) => {
    emit("onClick", event, treeNode);
}

const handleCheck = (treeNode: any, selectedNodes: any) => {
    emit("onCheck", treeNode, selectedNodes);
}

const handleTreeNodeUpdate = (array: Array<Object>) => {
    if (refChild.value) {
        // @ts-ignore
        refChild.value?.handleTreeNodeUpdate(array);
    }
}

const handleTreeNodeRemove = (ids: Array<string>) => {
    if (refChild.value) {
        // @ts-ignore
        refChild.value?.handleTreeNodeRemove(ids);
    }
}

const handleDestroy = () => {
    emit("onDestroy");
}

const handleDrop = (treeNodes: any, targetNode: any, moveType: any) => {
    emit("onDrop", treeNodes, targetNode, moveType);
}


onMounted(async () => {
    // 使用 $nextTick 确保 DOM 已经渲染完成
    await nextTick(() => {

    });
});

// 暴露给父组件的方法
defineExpose({ handleTreeNodeUpdate, handleTreeNodeRemove });

</script>
<style scoped></style>