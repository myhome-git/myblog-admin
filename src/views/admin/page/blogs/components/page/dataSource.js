import useDataSource from '@/hooks/useDataSource.js'
export default function() {
  return useDataSource({
    class: {
      type: 'lov',
      params: {
        code: 'SYSTEM_BLOG_CLASS'
      }
    }
  })
}
