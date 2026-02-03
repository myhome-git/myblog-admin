<template>
</template>
<script lang="ts" setup>
import { reactive, ref } from 'vue'
// @ts-ignore
import useStorage from '@/hooks/useStorage'
import { isValidValue } from '@/utils/utils'
// @ts-ignore
import api from './api'

const saveStorage  = useStorage()
saveStorage.chenage('sessionStorage')
let token = saveStorage.getValue('token')
console.log(token)
if(isValidValue(token)){
  location.href = `/admin`
}else{
  const urlParams = new URLSearchParams(window.location.search)
  token = urlParams.get('token')
  if(isValidValue(token)){
    api.updateInfo({
      headers: { token },
      data: { token }
    }).then(() => {
      saveStorage.setValue('token', token)
      location.href = `/admin`
    })
  }else{
    console.error('未发现token')
    location.href = `http://localhost:25170/login?source=${location.href}`
  }
}

</script>