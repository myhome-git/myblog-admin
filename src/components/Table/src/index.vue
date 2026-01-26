<template>
  <div class="c-table">
    <template v-if="gridOption.alert && toObject(gridOption.alert).message">
      <a-alert v-bind="toObject(gridOption.alert)"></a-alert>
    </template>
    <div class="child">
      <vxe-grid ref="xGrid"
        v-bind="gridOption"
        :columns="columns"
        :data="data">
        <!--分页-->
          <template #pager v-if="typeof unref(gridOption).data === 'function'">
            <div class="a-table-page-box">
              <a-pagination
                :size="size"
                v-model:current="pager.pageIndex"
                v-model:pageSize="pager.pageSize"
                v-model:total="pager.total"
                :page-size-options="['10', '50', '100', '200', '400', '1000', '2000', '5000', '10000']"
                show-size-changer
                show-quick-jumper
                :show-total="() => `共计 ${pager.total} 条`"
                @change="handlePageChange"
              />
            </div>
          </template>
        </vxe-grid>
    </div>
  </div>
</template>
<script setup>
import { ref, unref, computed, useAttrs, reactive, h, resolveComponent, onMounted, nextTick } from 'vue'
import { getType } from '@/utils/utils'
import useStorage from '@/hooks/useStorage'
import { useVModel } from '@/hooks/useVModel'
import { showModal } from '@/hooks/useModal'
import ModalConfirmDelete from "@/components/Modal/src/confirmDelete.vue"
import ModalConfirmValue from "@/components/Modal/src/confirmValue.vue"

const saveStorage = useStorage()
// const parentAttrs = useAttrs()
const props = defineProps({
  gridOption: {
    type: [Object],
    required: true,
    default: {}
  }
})
const size = 'small' || saveStorage.getValue('size')
// console.log(props, parentAttrs)

const emit = defineEmits(['update:gridOption'])
const model = useVModel(props, 'gridOption', emit)
const xGrid = ref(null)
const pager = reactive({
  total: 0,
  pageIndex: 1,
  pageSize: 100
})

const columns = computed(() => {
  return (unref(unref(gridOption).columns) || []).map((item) => {
    const align = item.align || 'center'
    switch (item.type) {
      case 'checkbox':
        Object.assign(item, { width: '50px', align })
        break
      case 'radio':
        Object.assign(item, { width: '50px', align })
        break
      case 'seq':
        Object.assign(item, { minWidth: '60px', align })
        break
      default:
        Object.assign(item, { 
          minWidth: '100px', align,
          filters: computed(() => {
            const m = []
            unref(data).map((i) => {
              if(!m.includes(i[item.field])){
                m.push(i[item.field])
              }
            })
            return m.map((i) => {
              return { label: i, value: i}
            })
          })
        })
        break
    }
    if(!!item.isTransform && !item.slots){
      Object.assign(item, {
        slots: {
          default: ({ row, column }) => {
            return row[`${column.field}Name`] || row[column.field]
          }
        }
      })
    }
    return item
  })
})
const data = ref([])
const _default = reactive({
  query: true,
  width: '100%',
  height: 'auto',
  minHeight: 80,
  loading: false,
  border: true,
  size,
  align: 'center', // 表头居中
  showOverflow: true,
  scrollX: { enabled: true },
  scrollY: { enabled: true },
  toolbarConfig: {
    custom: true,
    style: 'padding:0.6em;',
    slots: {
      // buttons: () => parentAttrs.gridOption.actions || [],
      tools(){
        return h(
          resolveComponent('a-space'), 
          { size, style: 'padding:0px 8px;' },
          {
            default: () => (unref(gridOption).actions || []).map((item) => {
              // 不直接修改 item.onClick，而是创建一个独立的 click handler
              let clickHandler = item.onClick;

              if(item.code === 'remove'){
                clickHandler = () => {
                  return showModal(
                    ModalConfirmDelete,
                    { data: [] },
                    { status: 'confirm', width: 460, height: 60, maskClosable: true }
                  ).then(() => {
                    return createOnClickHandler(item.onClick)();
                  });
                };
              } else if(item.code === 'import'){
                clickHandler = () => {
                  return new Promise((resolve, reject) => {
                    const input = document.createElement('input');
                    input.setAttribute('type', 'file');
                    input.setAttribute('hidden', true);
                    const handleFileChange = () => {
                      const file = input.files[0];
                      resolve();
                      input.removeEventListener('change', handleFileChange);
                      createOnClickHandler(item.onClick({ file }));
                    };
                    input.addEventListener('change', handleFileChange);
                    input.click();
                  });
                };
              } else if(item.options && item.options.confirmText){
                clickHandler = () => {
                  return showModal(
                    ModalConfirmValue,
                    { data: item.options.confirmText },
                    { status: 'confirm', width: 460, maskClosable: true }
                  ).then(() => {
                    return createOnClickHandler(item.onClick)();
                  });
                };
              } else {
                clickHandler = createOnClickHandler(item.onClick);
              }
              
              // 构造新的 props，不污染原始 item
              const buttonProps = {
                size,
                ...item,
                onClick: clickHandler
              }
              return h(resolveComponent('c-button'), buttonProps, () => []);
            })
          }
        );
      }
    }
  },
  columnConfig: {
    fixed: true,
    autoOptions: {
      isCalcHeader: false,
      isCalcBody: true,
      isCalcFooter: true
    },
    resizable: true, 
    useKey: true, 
    maxFixedSize: 12
  },
  'row-config': {
    useKey: true,
    keyField: '_row_index',
    isHover: true,
    height: 36,
    isCurrent: true
  },
  footerData: [],
  showHeaderOverflow: true,
  showFooterOverflow: true,
  checkboxConfig: {
    highlight: false, // 关闭高亮功能
    range: false     // 关闭范围选择功能
  },
  virtualXConfig: {
    enabled: true,
    gt: 50,
    oSize: 50,
    immediate: false,
    scrollToLeftOnChange: false
  },
  virtualYConfig: {
    enabled: true
  },
  filterConfig: {
    isEvery: true,
    showIcon: true
  }
})
const gridOption = computed(() => {
  return Object.assign({
    ..._default,
    showFooter: unref(computed(() => {
      return !!(unref(model).footerData || []).length > 0
    })),
  }, unref(model))
})

function handlePageChange(page, pageSize) {
  pager.pageIndex = page
  pager.pageSize = pageSize
  processData()
}

function processData(obj) {
  const rawData = obj || unref(gridOption).data;
  if (getType(rawData) === 'function') {
    _default.loading = true
    return rawData({...pager}).then((res) => {
      if(Array.isArray(res)){
        requestAnimationFrame(() => {
          data.value = res
        })
        // return unref(xGrid).loadData(res)
      }if (getType(res) === 'object') {
        requestAnimationFrame(() => {
          data.value = res.content
          pager.total = res.total
        })
        // return unref(xGrid).loadData(res.content || []);
      } 
    }).finally(() => {
      _default.loading = false
    })
  } else {
    return unref(xGrid).loadData(rawData || [])
  }
}

function handleReload() {
  processData()
}

// 创建统一的onClick处理器
const createOnClickHandler = (originalOnClick) => {
  return function() {
    if(originalOnClick){
      return originalOnClick(props.row)
    }
    return Promise.resolve(props.row)
  }
}

onMounted(() => {
  nextTick(() => {
    if(_default.query){
      handleReload()
    }
  })
})

defineExpose({
  reload: handleReload,
  ref: xGrid
});

</script>
<style lang="scss" scoped>
  .c-table{
    width: 100%;
    max-width: 100%;
    max-height: 100%;
    height: calc(100% - 10px);
    overflow: hidden;
    display: flex;
    flex-direction:column;
  }
  .c-table > .child {
    flex-grow: 1; /* 子元素可以增长，占满剩余空间 */
  }
  :deep(.vxe-grid--toolbar-wrapper){
    position: relative;
  }
  :deep(.vxe-toolbar){
    z-index: 1;
  }
  :deep(.vxe-toolbar::before){
    display: block;
    content: '';
    position: absolute;
    left: 0;
    top: -1px;
    width: 100%;
    height: calc(100% + 2px);
    border: 1px solid #eee;
    z-index: -1;
  }
  .a-table-page-box{
    padding: 6px 20px;
    position: relative;
    z-index: 1;
  }
  .a-table-page-box::before{
    display: block;
    content: '';
    position: absolute;
    left: 0;
    top: -1px;
    width: 100%;
    height: calc(100% + 2px);
    border: 1px solid #eee;
    z-index: 1;
  }
  .a-table-page-box > ul{
    position: relative;
    z-index: calc(infinity);
  }
</style>
