import { createApi } from '@/hooks/useApi'
export default createApi({
  class: '/api/app/blog-query/getClassAll',
  jianshu: '/api/app/blog-query/list/jianshu',
  hot: '/api/app/blog-query/hot',
  link: '/api/app/blog-query/link',
  detail: '/api/app/blog-query/detail'
})
