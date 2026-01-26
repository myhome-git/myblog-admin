import { createApi } from '@/hooks/useApi'
export default createApi({
  page: '/api/admin/link/page',
  insert: '/api/admin/link/insert',
  update: '/api/admin/link/update',
  delete: '/api/admin/link/delete'
})
