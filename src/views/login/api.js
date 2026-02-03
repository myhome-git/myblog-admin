import { createApi } from '@/hooks/useApi'
export default createApi({
  getLogin: '/api/user-verification/get-login',
  updateInfo: '/api/user-verification/update',
})
