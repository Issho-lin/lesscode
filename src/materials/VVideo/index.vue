<!--
 * @Author: linqibin
 * @Date: 2022-11-22 10:48:11
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-22 11:18:05
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
-->
<script lang="ts" setup>
import type { IMaterial } from '@/materials/data'

interface IProps {
    propValue: {
        src: string
        controls: boolean
        muted: boolean
        autoplay: boolean
        loop: boolean
        poster: string
    }
    element?: IMaterial
}

const props = defineProps<IProps>()
</script>
<template>
    <video :src="props.propValue.src" class="v-video" :controls="props.propValue.controls"
        :muted="props.propValue.muted" :autoplay="props.propValue.autoplay" :loop="props.propValue.loop" :poster="props.propValue.poster" />
</template>
<style lang="scss" scoped>
.v-video {
    width: 100%;
    height: 100%;
}
</style>