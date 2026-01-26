import { createApi } from '@/hooks/useApi'
export default createApi({
  detail: '/api/admin/blogs/detail',
  insert: '/api/admin/blogs/insert',
  update: '/api/admin/blogs/update'
})
