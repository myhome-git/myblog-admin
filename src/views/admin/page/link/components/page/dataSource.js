import useDataSource from '@/hooks/useDataSource.js'
export default function() {
  return useDataSource({
    winOpenTarget: {
      type: 'lov',
      params: {
        code: 'WIN_OPEN_TARGET'
      }
    }
  })
}
