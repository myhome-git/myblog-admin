import { createApi } from '@/hooks/useApi'
export default createApi({
  page: '/api/admin/notepad/page',
  insert: '/api/admin/notepad/insert',
  update: '/api/admin/notepad/update',
  delete: '/api/admin/notepad/delete'
})
