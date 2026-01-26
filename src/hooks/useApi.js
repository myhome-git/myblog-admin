import useRequest from './useRequest'
import{ getType } from '@/utils/utils'
export function createApi(option){
    const req = {}
    Object.keys(option).forEach((key) => {
        req[key] = (ops) => {
            const value = option[key]
            const defaultConf = {
                url: value,
                method: 'post'
            }
            if(getType(value) === 'object'){
                Object.assign(defaultConf, value, ops)
            }
            Object.assign(defaultConf, ops)
            return useRequest(defaultConf)
        }
    })
    return req
}
export default { createApi }