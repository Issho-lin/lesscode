<!--
 * @Author: linqibin
 * @Date: 2022-11-21 17:23:47
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-22 09:41:03
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
-->
<script lang="ts" setup>
import { useCurMaterialStore } from '@/store/material'
import type { IMaterial } from '@/materials/data'

interface IProps {
  propValue: {
    value: string
    placeholder: string
  }
  element?: IMaterial
}

const props = defineProps<IProps>()

const curMaterialStore = useCurMaterialStore()

function handleInput(v: string) {
    curMaterialStore.setShapeStyle({
        propValue: {
            value: v
        }
    })
}

</script>
<template>
<el-input :placeholder="props.propValue.placeholder" :model-value="props.propValue.value" @input="handleInput" class="v-input" />
</template>
<style lang="scss" scoped>
  .v-input {
    width: 100%;
    height: 100%;
  }
</style>