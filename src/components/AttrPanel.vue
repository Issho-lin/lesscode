<!--
 * @Author: linqibin
 * @Date: 2022-11-10 15:56:58
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-23 15:32:08
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
-->
<script lang="ts" setup>
import CanvasAttr from './CanvasAttr.vue'
import Animation from './Animation/index.vue'
import { CommonAttr } from '@/materials'
import * as MaterialsAttr from '@/materials/attr'
import { useCurMaterialStore } from '@/store/material'
import { storeToRefs } from 'pinia'

const curMaterialStore = useCurMaterialStore()
const { curMaterial } = storeToRefs(curMaterialStore)

</script>
<template>
  <el-tabs v-if="curMaterial">
    <el-tab-pane label="属性">
      <CommonAttr />
      <component :is="MaterialsAttr[curMaterial?.component + 'Attr']" />
    </el-tab-pane>
    <el-tab-pane label="动画">
      <Animation />
    </el-tab-pane>
    <el-tab-pane label="事件" />
  </el-tabs>
  <CanvasAttr v-else />
</template>
<style lang="scss" scoped>
:global(.el-tab-pane) {
  padding: 0 14px 10px;
}
</style>
