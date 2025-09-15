<!--
 * @Author: linqibin
 * @Date: 2022-11-21 18:49:04
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-23 15:32:39
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
-->
<script lang="ts" setup>
import { useCurMaterialStore } from '@/store/material'
import { storeToRefs } from 'pinia'

const curMaterialStore = useCurMaterialStore()
const { curMaterial } = storeToRefs(curMaterialStore)

const options = ['fill', 'contain', 'cover', 'none', 'scale-down']

</script>
<template>
    <el-form v-if="curMaterial && typeof curMaterial.propValue === 'object'" label-width="90px" label-position="left">
        <el-form-item label="自适应方式">
            <el-select v-model="curMaterial.style['objectFit']" clearable filterable style="width: 260px">
                <el-option v-for="item in options" :key="item" :label="item" :value="item" />
            </el-select>
        </el-form-item>
        <el-form-item label="视频链接">
            <el-input v-model="curMaterial.propValue.src" type="textarea" :rows="3" style="width: 260px" />
        </el-form-item>
        <el-form-item label="自动播放">
            <el-switch v-model="curMaterial.propValue.autoplay" />
        </el-form-item>
        <el-form-item label="循环播放">
            <el-switch v-model="curMaterial.propValue.loop" />
        </el-form-item>
        <el-form-item label="静音">
            <el-switch v-model="curMaterial.propValue.muted" />
        </el-form-item>
        <el-form-item label="控制条">
            <el-switch v-model="curMaterial.propValue.controls" />
        </el-form-item>
        <el-form-item label="默认图地址">
            <el-input v-model="curMaterial.propValue.poster" type="textarea" :rows="3" style="width: 260px" />
        </el-form-item>
    </el-form>
</template>
<style lang="scss" scoped>
.insert {
    display: inline-block;
    line-height: 1;
    white-space: nowrap;
    cursor: pointer;
    background: #fff;
    border: 1px solid #dcdfe6;
    color: #606266;
    appearance: none;
    text-align: center;
    box-sizing: border-box;
    outline: 0;
    margin: 0;
    transition: 0.1s;
    font-weight: 500;
    padding: 9px 15px;
    font-size: 12px;
    border-radius: 3px;
    margin-left: 10px;

    &:active {
        color: #3a8ee6;
        border-color: #3a8ee6;
        outline: 0;
    }

    &:hover {
        background-color: #ecf5ff;
        color: #3a8ee6;
    }
}
</style>