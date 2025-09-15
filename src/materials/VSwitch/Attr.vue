<!--
 * @Author: linqibin
 * @Date: 2022-11-23 15:30:21
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-23 16:16:47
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
    <el-form-item label="开启内容">
      <el-input v-model="curMaterial.propValue.activeText" style="width: 260px" />
    </el-form-item>
    <el-form-item label="关闭内容">
      <el-input v-model="curMaterial.propValue.inactiveText" style="width: 260px" />
    </el-form-item>
    <el-form-item label="尺寸">
        <el-radio-group v-model="curMaterial.propValue.size">
            <el-radio-button label="large" />
            <el-radio-button label="default" />
            <el-radio-button label="small" />
        </el-radio-group>
    </el-form-item>
    <el-form-item label="当前状态">
        <el-switch v-model="curMaterial.propValue.value" />
    </el-form-item>
    <el-form-item label="开启颜色">
        <el-color-picker
            v-model="curMaterial.propValue.activeColor"
            show-alpha
        />
    </el-form-item>
    <el-form-item label="关闭颜色">
        <el-color-picker
            v-model="curMaterial.propValue.inactiveColor"
            show-alpha
        />
    </el-form-item>
</el-form>
</template>