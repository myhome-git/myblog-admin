import { createApi } from '@/hooks/useApi'
export default createApi({
  page: '/api/admin/blogs/page',
  insert: '/api/admin/blogs/insert',
  update: '/api/admin/blogs/update',
  delete: '/api/admin/blogs/delete',
  getClassAll: '/api/admin/blog-class/getClassAll',
  detail: '/api/admin/blogs/detail'
})
