import { createApi } from '@/hooks/useApi'
export default createApi({
  page: '/api/admin/welcome/page',
  blogs: '/api/admin/welcome/blogs/list/simple',
  menu: '/sys-api/admin/user-role-menu/list'
})
