import useTableActions from '@/hooks/useTableActions'
import useGrid from '@/hooks/useGrid'
import api from './api'
import { showModal } from '@/hooks/useModal'
import ModalAdd from './modal/add.vue'
import { handleDecodemultiple } from '@/utils/utils.js'
export default function({ permission, pageData, gridRef, dataSource }) {
  const tabKey = 'table'
  const { reload, checkboxData } = useGrid({ ref: gridRef, tabKey })
  const canEdit = ref(true)
  const tableAction = useTableActions(
    {
      permission,
      onEdit(row) {
        return showModal(
          ModalAdd,
          {
            data: { id: row.id },
            dataSource,
            canEdit
          },
          {
            status: 'edit',
            title: '编辑',
            width: 1000,
            fullscreen: true
          }
        ).then(() => {
          reload()
        })
      },
      onRemove(row) {
        return api.delete({ data: [row.id] }).then(() => {
          reload()
        })
      }
    },
    ({ setColumnWidth }) => {
      setColumnWidth(180)
    }
  )

  const beforeColumns = [
    {
      type: 'checkbox',
      fixed: 'left'
    },
    {
      type: 'seq',
      fixed: 'left'
    },
    {
      title: 'ID',
      field: 'id'
    },
    {
      title: '分类',
      field: 'classId',
      isTransform: true
    },
    {
      title: '标题',
      field: 'title',
      width: '300px',
      align: 'left',
      slots: {
        default: ({ row, column }) => {
          return h(resolveComponent('c-button'), {
            type: 'link',
            href: `/app/blog?id=${row.id}`,
            target: '_blank',
          }, () => [row[column.field]])
        }
      }
    },
    {
      title: '创建时间',
      field: 'create_time',
      width: '150px',
    },
    {
      title: '更新时间',
      field: 'update_time',
      width: '150px',
    },
  ]

  const demyCol = ref([])
  const columns = computed(() =>
    beforeColumns.concat(unref(demyCol).concat([tableAction]))
  )

  const handleContent = (data) => {
    data.map((item) => {
      item = handleDecodemultiple(item, item.key, ['title'])
      return item
    })
  }

  return {
    title: '列表',
    tabKey,
    actions: [
      {
        title: '新增',
        code: 'add',
        onClick() {
          return showModal(
            ModalAdd,
            {
              data: {},
              dataSource
            },
            {
              status: 'add',
              title: '新增',
              width: 1000,
              fullscreen: true
            }
          ).then(() => {
            reload()
          })
        }
      },
      {
        title: '批量删除',
        code: 'remove',
        options: {
          disabled() {
            return !!unref(checkboxData).length < 1
          },
        },
        onClick() {
          return api.delete({
            data: unref(checkboxData).map((item) => item.id)
          }).then(() => {
            reload()
          })
        }
      }
    ],
    columns,
    data: (params = {}) => {
      return api.page({ data: { ...params, ...pageData } }).then((res) => {
        handleContent(res.content)
        return res
      })
    }
  }
}
