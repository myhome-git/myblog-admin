import { message } from 'ant-design-vue'
export const useMessage = function(promise){
    return new Promise((resolve) => {
        promise.then((data) => {
            message.success('操作成功')
            resolve(data)
        }).catch(() => {
            message.error('操作失败')
            // reject(error)
        })
    })
}

export default useMessage