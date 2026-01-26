<template>
  <c-grid :pageData="pageData" :pageOption="pageOption" ref="gridRef"></c-grid>
</template>

<script setup>
import Setup from './components/page'

const gridRef = ref(null)
const { pageData, pageOption } = Setup({ gridRef })
</script>
