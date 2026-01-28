import { createApi } from '@/hooks/useApi'
export default createApi({
  login: '/sys-api/user-verification',
  updateInfo: '/api/user-verification/update',
})
