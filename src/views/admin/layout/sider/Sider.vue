<template>
    <a-layout-sider v-model:collapsed="collapsed" collapsible theme="light" width="260">
        <div class="logo">
            <BookOutlined class="logo-icon" />
            <span v-if="!collapsed" class="logo-text">博客管理系统</span>
        </div>
        <a-menu id="dddddd" v-model:openKeys="openKeys" 
            v-model:selectedKeys="selectedKeys" 
            style="width: auto;height:calc(100% - 17px);overflow: auto;"
            mode="inline" :items="items" @click="handleClick"></a-menu>
    </a-layout-sider>
</template>
<script lang="ts" setup>
import { reactive, ref, watch, VueElement, h, onMounted, nextTick } from 'vue';
import { RouterLink, RouterView, useRouter } from 'vue-router';
import {
    HomeOutlined,
    MailOutlined,
    AppstoreOutlined,
    SettingOutlined,
    UserOutlined,
    MehOutlined,
    UnorderedListOutlined,
    BookOutlined,
    DatabaseOutlined
} from '@ant-design/icons-vue';
import type { MenuProps, ItemType } from 'ant-design-vue';

const collapsed = ref<boolean>(false);
const selectedKeys = ref<string[]>(['/']);
const openKeys = ref<string[]>(['/']);

function getItem(
    label: VueElement | string,
    key: string,
    icon?: any,
    children?: ItemType[],
    type?: 'group',
): ItemType {
    return {
        key,
        icon,
        children,
        label,
        type,
    } as ItemType;
}

const tempTest = (list: any) => {
    const newlist: any = [];
    list.forEach((item: any) => {
        // 过滤掉 display===false 的菜单项
        if (item.visible === 0 || item.visible === '0' || item.visible === false) {
            return;
        }

        let it = null, iconResult = null;
        switch (item.icon) {
            case "home":
                iconResult = () => h(HomeOutlined);
                break;
            case "set":
                iconResult = () => h(SettingOutlined);
                break;
            case "user":
                iconResult = () => h(UserOutlined);
                break;
            case "about":
                iconResult = () => h(MehOutlined);
                break;
            case "list":
                iconResult = () => h(UnorderedListOutlined);
                break;
            case "database":
                iconResult = () => h(DatabaseOutlined);
                break;
            default:
                break;
        }
        if (item.children) {
            const childList = tempTest(item.children);
            it = getItem(item.__name || item.name, item.path, iconResult, childList);
        } else {
            it = getItem(item.__name || item.name, item.path, iconResult, undefined, undefined);
        }
        newlist.push(it);
    });
    return newlist;
}

// 获取路由对象
const router = useRouter()
const routerList = ref(router?.options?.routes)

// 初始化菜单数据
const items: ItemType[] = reactive([])

const initMenu = async () => {
    // 动态获取路由数据的函数
    const newRouterList: any = []
    routerList.value.map((item: any) => {
        if (item.path === "/admin") {
            if (item.children) {
                item.children.map((it: any) => {
                    newRouterList.push(it)
                })
            } else {
                newRouterList.push(item)
            }
        }
    })
    const processedMenu = tempTest(newRouterList)
    items.length = 0
    items.push(...processedMenu)
}

const handleClick: MenuProps['onClick'] = e => {
    // @ts-ignore
    router.push({ path: e.key })
}

// 监听路由变化，根据需要更新菜单
watch(() => router.currentRoute.value, () => {
    // 更新选中的菜单项
    selectedKeys.value = [router.currentRoute.value.path]
    // 计算当前路由的父级路径，用于展开菜单
    const currentPath = router.currentRoute.value.path
    const parentPath = currentPath.substring(0, currentPath.lastIndexOf('/'))
    if (parentPath && parentPath !== '/') {
        openKeys.value = [parentPath]
    }
}, { immediate: true })

onMounted(() => {
    nextTick(() => {
        // 初始化菜单
        initMenu()
    })
})
</script>
<style scoped>
/* Sider 组件边框 */
.ant-layout-sider {
    border-right: 1px solid #f0f0f0 !important;
}
:deep(.ant-layout-sider-trigger){
    display: none;
}
:where(.css-dev-only-do-not-override-1p3hq3p).ant-menu-light.ant-menu-root.ant-menu-inline,
:where(.css-dev-only-do-not-override-1p3hq3p).ant-menu-light.ant-menu-root.ant-menu-vertical {
    border-inline-end: none !important;
}

/* 确保子菜单没有右边框 */
.ant-menu-sub {
    border-right: none !important;
    border-inline-end: none !important;
}

.logo {
    height: 32px;
    margin: 16px;
    background: rgba(24, 144, 255, 0.1);
    display: flex;
    align-items: center;
    padding: 0 16px;
    border-radius: 4px;
}

.logo-icon {
    font-size: 20px;
    color: #1890ff;
}

.logo-text {
    margin-left: 12px;
    font-size: 16px;
    font-weight: 600;
    color: #1890ff;
    white-space: nowrap;
    transition: opacity 0.3s;
}

.site-layout .site-layout-background {
    background: #fff;
}

[data-theme='dark'] .site-layout .site-layout-background {
    background: #141414;
}

a {
    /* 或者更具体的选择器，例如 router-link-active */
    text-decoration: none;
    /* 移除下划线 */
    color: inherit;
    /* 继承父元素的颜色 */
    /* 其他样式重置 */
}

a:hover {
    /* 或者更具体的选择器，例如 router-link-active */
    color: inherit;
    /* 继承父元素的颜色 */
    transition: none;
}
</style>
