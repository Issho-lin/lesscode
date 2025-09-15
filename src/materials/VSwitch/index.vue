<!--
 * @Author: linqibin
 * @Date: 2022-11-23 15:08:44
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-25 14:39:19
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
-->
<script lang="ts" setup>
import { useCurMaterialStore } from '@/store/material'
import type { IMaterial } from '@/materials/data'

interface IProps {
    propValue: {
        activeText: string
        inactiveText: string
        size: string
        value: boolean
        activeColor: string
        inactiveColor: string
    }
    element?: IMaterial
}

const props = defineProps<IProps>()

const curMaterialStore = useCurMaterialStore()

function handleChange(value: boolean) {
    curMaterialStore.setShapeStyle({
        propValue: { value }
    })
}
</script>
<template>
    <el-switch :size="props.propValue.size" :inline-prompt="true" :active-text="props.propValue.activeText"
        :inactive-text="props.propValue.inactiveText" :model-value="props.propValue.value" @change="handleChange"
        :style="{'--el-switch-on-color': props.propValue.activeColor, '--el-switch-off-color': props.propValue.inactiveColor}" />
</template>