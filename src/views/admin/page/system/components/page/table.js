import useTableActions from '@/hooks/useTableActions'
import useGrid from '@/hooks/useGrid'
import api from './api'
import { showModal } from '@/hooks/useModal'
import ModalAdd from './modal/add.vue'
export default function({ permission, pageData, gridRef }) {
  const tabKey = 'table'
  const { reload, checkboxData } = useGrid({ ref: gridRef, tabKey })
  const tableAction = useTableActions(
    {
      permission,
      onEdit(row) {
        return showModal(
          ModalAdd,
          {
            data: row
          },
          {
            status: 'edit',
            title: '编辑',
            width: 500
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
      field: 'id',
      width: '100px',
    },
    {
      title: '类型',
      field: 'type',
      width: '200px',
      align: 'left'
    },
    {
      title: '键',
      field: 'key',
      width: '200px',
      align: 'left'
    },
    {
      title: '值',
      field: 'value',
      width: '200px',
      align: 'left'
    },
    {
      title: '备注',
      field: 'remark',
      width: '200px',
      align: 'left'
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

  const handleContent = () => {}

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
              data: null
            },
            {
              status: 'add',
              title: '新增',
              width: 500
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
          }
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
