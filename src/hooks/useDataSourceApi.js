import { createApi } from '@/hooks/useApi'
export default createApi({
  lovHeader: '/sys-api/admin/lov/lov-header',
  lov: '/sys-api/admin/lov/lov-detail'
})
