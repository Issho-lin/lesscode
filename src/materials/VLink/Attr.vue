<!--
 * @Author: linqibin
 * @Date: 2022-11-15 16:35:49
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-28 15:09:54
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
    <el-form-item label="链接文案">
      <el-input
        v-model="curMaterial.propValue.content"
        type="textarea"
        :rows="3"
        style="width: 260px"
      />
    </el-form-item>
    <el-form-item label="页面目标">
      <el-radio-group v-model="curMaterial.propValue.target">
        <el-radio label="_blank">新开页面</el-radio>
        <el-radio label="_self">当前页面</el-radio>
      </el-radio-group>
    </el-form-item>
    <el-form-item label="跳转链接">
      <el-input
        v-model="curMaterial.propValue.href"
        type="textarea"
        :rows="3"
        style="width: 260px"
      />
    </el-form-item>
  </el-form>
</template>
