<!--
 * @Author: linqibin
 * @Date: 2022-11-07 14:48:20
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-14 10:43:38
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
-->
<script lang="ts" setup>
import zhCn from 'element-plus/dist/locale/zh-cn.min.js'
import { ref } from 'vue'
const locale = ref(zhCn)
</script>
<template>
  <el-config-provider :locale="locale">
    <router-view />
  </el-config-provider>
</template>
