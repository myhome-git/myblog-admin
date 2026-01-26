<template>
    <a-layout v-if="!loading" style="height: 100vh;">
        <Sider></Sider>
        <a-layout>
            <a-layout-header
                style="background: #fff; padding: 0px 14px;display: grid; grid-template-columns: 1fr auto; align-items: center;">
                <span></span>
                <NavigationMenu></NavigationMenu>
            </a-layout-header>
            <a-layout-content style="margin: 0px;position: relative;">
                <div>
                    <PageHeader />
                </div>
                <div class="view-container-box" :style="{ padding: '0px' }">
                    <div class="view-container" :style="{ minHeight: '360px' }">
                        <RouterView></RouterView>
                    </div>
                </div>
            </a-layout-content>
            <a-layout-footer style="text-align: center;padding:8px 50px;display: none;">
                Ant Design ©2018 Created by Ant UED
            </a-layout-footer>
        </a-layout>
    </a-layout>
</template>
<script lang="ts" setup>
const components = import.meta.glob('@/views/**/*.vue')
// console.log(components)
import { onMounted, nextTick, onUnmounted, ref } from 'vue';
import { RouterView } from 'vue-router'
import Sider from "./layout/sider/Sider.vue"
import PageHeader from "./layout/pageHeader/PageHeader.vue"
import NavigationMenu from "./layout/navigationMenu/NavigationMenu.vue"
// @ts-ignore
import api from './api'

const loading = ref(true)

// 挂载事件
onMounted(async () => {
    // 使用 $nextTick 确保 DOM 已经渲染完成
    await nextTick(async () => {
        loading.value = false
        // api.getPermission().then((res: any) => {
        //     loading.value = false
        //     const obj:any = {}
        //     res.map((item: any) => {
        //         if(!(obj[item.treeId] instanceof Array)){
        //             obj[item.treeId] = []
        //         }
        //         obj[item.treeId].push(item.value)
        //     })
        //     return obj
        // }).then((res: any) => {
        //     console.log(res)
        //     loading.value = false
        // })
    });
});

onUnmounted(() => {
    
});
</script>
<style scoped>
.site-layout .site-layout-background {
    background: #fff;
}

[data-theme='dark'] .site-layout .site-layout-background {
    background: #141414;
}

.view-container-box {
    position: absolute;
    width: 100%;
    height: calc(100% - 40px);
    overflow: hidden;
    display: grid;
    grid-template-rows: 1fr;
    grid-template-columns: 1fr;
}

.view-container {
    background: #fff;
    overflow: auto;
    position: relative;
    display: grid;
    grid-template-rows: 1fr;
    grid-template-columns: 1fr;
}
</style>