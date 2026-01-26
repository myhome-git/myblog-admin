import { unref, computed } from 'vue'
export default function useTable(option){
    if(!option.ref){
        throw new Error('is not ref')
    }
    const tabKey = option.tabKey
    let tableRef = ref(null)
    if(!tabKey){
        tableRef = option.ref
    }else{
        Object.assign(tableRef.value, { [tabKey]: option.ref })
    }
    const getTable = () => {
        try{
            const sourceTable = tabKey ? unref(tableRef)[tabKey] : unref(tableRef)
            return sourceTable
        } catch {
            return null
        }
    }
    const checkboxData = computed(() => {
        if(getTable()){
            return unref(getTable().ref).getCheckboxRecords()
        }
        return []
    })
    const checkRadioData = computed(() => {
        if(getTable()){
            return unref(getTable().ref).getRadioRecord()
        }
        return null
    })
    const reload = function(){
        if(getTable()){
            return getTable().reload()
        }
        return () => {}
    }

    return {
        getTable,
        reload,
        checkboxData,
        checkRadioData
    }
}