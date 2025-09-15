<!--
 * @Author: linqibin
 * @Date: 2022-11-15 16:35:49
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-28 15:11:01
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
  <el-form v-if="curMaterial">
    <el-form-item label="按钮文案">
      <el-input
        v-model="curMaterial.propValue.content"
        type="textarea"
        :rows="3"
        style="width: 260px"
      />
    </el-form-item>
  </el-form>
</template>
