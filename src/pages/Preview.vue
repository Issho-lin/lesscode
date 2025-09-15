<script lang="ts" setup>
import { useCanvasStore } from '@/store/canvas'
import { useMaterial } from '@/store/material'
import { storeToRefs } from 'pinia'
import { reactive } from 'vue'
import * as Materials from '@/materials'
import { getStyle, getShapeStyle } from '@/utils/style'


const canvasStore = useCanvasStore()
const { canvasStyle } = storeToRefs(canvasStore)

const materialsStore = useMaterial()
const { materialsCom } = storeToRefs(materialsStore)

const componentData = reactive([...materialsCom.value])

</script>
<template>
    <div class="container" :style="canvasStyle">
        <div class="component" v-for="item in componentData" :key="item.id" :style="getShapeStyle(item.style) as any">
            <component :is="Materials[item.component]" :prop-value="item.propValue" :element="item"
                :style="getStyle(item.style)" />
        </div>
    </div>
</template>
<style lang="scss" scoped>
    .component {
        position: absolute;
    }
</style>