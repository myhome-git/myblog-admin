import useTable from './table'
import useForm from './form'
import useDataSource from './dataSource'
import { reactive } from 'vue'

export default function({ gridRef }) {
  const permission = {
    edit: true,
    remove: true
  }

  const pageData = reactive({})
  const { dataSource, dataSourceDispatch, then: dsCallback } = useDataSource(pageData)

  const formConfig = useForm({ dataSource, dataSourceDispatch, pageData, gridRef })
  const defaultTable = useTable({ permission, dataSource, pageData, gridRef })
  const pageOption = {
    query: true,
    formConfig,
    createLoad: true,
    actions: [],
    tableConfig: [defaultTable]
  }
  dsCallback(() => {
    console.log(dataSource)
  })
  return {
    pageData,
    pageOption,
    handleQuery() {}
  }
}
