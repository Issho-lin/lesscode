<!--
 * @Author: linqibin
 * @Date: 2022-11-10 08:34:28
 * @LastEditors: liuyue
 * @LastEditTime: 2022-11-10 16:55:55
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
-->
<script lang="ts" setup>
import { onMounted, reactive } from 'vue'

interface IProps {
  propValue: {
    data: [string]
  }
}

const props = defineProps<IProps>()

const tableData = reactive<any>([])

function handleTableData(data: [string]) {
  if (data.length <= 1) {
    return
  }
  const th = data[0]
  const td = data.slice(1) || []

  td.forEach((item: any) => {
    let obj: any = {}
    item.forEach((o: any, idx: any) => {
      obj[th[idx]] = o
    })
    tableData.push({ ...obj })
  })
}

onMounted(() => {
  handleTableData(props.propValue.data)
})
</script>

<template>
  <el-table :data="tableData" style="width: 100%" v-if="props.propValue.data.length > 0">
    <el-table-column
      v-for="(item, index) in props.propValue.data[0]"
      :key="index"
      :prop="item"
      :label="item"
      min-width="180"
    />
  </el-table>
</template>

<style lang="scss" scoped>
.el-table {
  width: 100%;
  height: 100%;
}
</style>
