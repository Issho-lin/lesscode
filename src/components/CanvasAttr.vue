<!--
 * @Author: linqibin
 * @Date: 2022-11-09 17:21:04
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-10 15:59:01
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
-->
<script lang="ts" setup>
import { reactive } from 'vue'
import { useCanvasStore } from '@/store/canvas'
import { storeToRefs } from 'pinia'

const options = reactive<Record<string, string>>({
  color: '颜色',
  opacity: '不透明度',
  backgroundColor: '背景色',
  fontSize: '字体大小',
})

const canvasStore = useCanvasStore()
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const { canvasStyleData } = storeToRefs(canvasStore) as any

function isIncludesColor(str: string) {
  return str.toLowerCase().includes('color')
}
</script>
<template>
  <div class="attr-container">
    <p class="title">画布属性</p>
    <el-form style="padding: 20px">
      <el-form-item v-for="(key, index) in Object.keys(options)" :key="index" :label="options[key]">
        <el-color-picker v-if="isIncludesColor(key)" v-model="canvasStyleData[key]" show-alpha />
        <el-input v-else v-model.number="canvasStyleData[key]" type="number" />
      </el-form-item>
    </el-form>
  </div>
</template>
<style lang="scss" scoped>
.attr-container {
  .title {
    text-align: center;
    margin-bottom: 10px;
    height: 40px;
    line-height: 40px;
    border-bottom: 2px solid #e4e7ed;
    font-size: 14px;
    font-weight: 500;
    color: #303133;
  }
}
</style>
