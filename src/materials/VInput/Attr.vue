<!--
 * @Author: linqibin
 * @Date: 2022-11-21 18:32:37
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-23 15:33:31
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
-->
<script lang="ts" setup>
import { useCurMaterialStore } from '@/store/material'
import { storeToRefs } from 'pinia'

const { curMaterial } = storeToRefs(useCurMaterialStore())
</script>
<template>
  <el-form v-if="curMaterial && typeof curMaterial.propValue === 'object'">
    <el-form-item label="占位符">
      <el-input v-model="curMaterial.propValue.placeholder" type="textarea" :rows="3" style="width: 260px" />
    </el-form-item>
    <el-form-item label="输入内容">
      <el-input v-model="curMaterial.propValue.value" type="textarea" :rows="3" style="width: 260px" />
    </el-form-item>
  </el-form>
</template>