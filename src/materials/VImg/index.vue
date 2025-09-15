<!--
 * @Author: linqibin
 * @Date: 2022-11-21 18:42:28
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-22 09:37:45
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
-->
<script lang="ts" setup>
import type { IMaterial } from '@/materials/data'

interface IProps {
    propValue: {
        src: string
    }
    element?: IMaterial
}

const props = defineProps<IProps>()

</script>
<template>
    <img :src="props.propValue.src" alt="" class="v-img" draggable="false">
</template>
<style lang="scss" scoped>
.v-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    // -webkit-user-drag: none;
}
</style>