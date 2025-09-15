<!--
 * @Author: linqibin
 * @Date: 2022-11-16 15:09:26
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-16 16:46:25
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
-->
<script lang="ts" setup>
import List from './List.vue'

let showList = $ref(false)

function handleAdd() {
    showList = true
}

function handleClose() {
    showList = false
}
</script>
<template>
    <div class="animation-panel">
        <el-button @click="handleAdd">添加动画</el-button>
        <el-button>预览动画</el-button>
    </div>
    <List :show="showList" @close="handleClose" />
</template>
<style lang="scss" scoped>
.animation-panel {
    text-align: center;
}
</style>