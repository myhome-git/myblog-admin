import { createApi } from '@/hooks/useApi'
export default createApi({
  page: '/api/admin/system/page',
  insert: '/api/admin/system/insert',
  update: '/api/admin/system/update',
  delete: '/api/admin/system/delete'
})
