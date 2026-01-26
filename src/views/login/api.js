import { createApi } from '@/hooks/useApi'
export default createApi({
  login: '/sys-api/user-verification',
  update: '/api/user-verification/update',
})
