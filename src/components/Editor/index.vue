<!--
 * @Author: linqibin
 * @Date: 2022-11-08 10:51:57
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-28 16:29:01
 * @Description: 画布编辑器
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
-->
<script lang="ts" setup>
import { useCanvasStore } from '@/store/canvas'
import { useCurMaterialStore, useMaterial } from '@/store/material'
import { storeToRefs } from 'pinia'
import Grid from './Grid.vue'
import Shape from './Shape.vue'
import Area from './Area.vue'
import * as Materials from '@/materials'
import ContextMenu from './ContextMenu.vue'
import { getShapeStyle, getStyle } from '@/utils/style'
import { markRaw, onMounted, reactive } from 'vue'
import { useComposeStore } from '@/store/compose'
import { useContextMenu } from '@/store/contextmenu'

const contextMenuStore = useContextMenu()

const canvasStore = useCanvasStore()
const { canvasStyle } = storeToRefs(canvasStore)

const materialsStore = useMaterial()
const { materialsCom } = storeToRefs(materialsStore)

const composeStore = useComposeStore()

const curMaterialStore = useCurMaterialStore()
const { curMaterial } = storeToRefs(curMaterialStore)

onMounted(() => {
  composeStore.getEditor()
})

// function handleInput(element: any, value: any) {
//   //根据文本组件高度调整 shape 高度
//   curMaterialStore.setShapeStyle({
//     height: getTextareaHeight(element, value),
//   })
// }

// function getTextareaHeight(
//   element: { style: { lineHeight: any; fontSize: any; height: any } },
//   text: { split: (arg0: string) => { (): any; new (): any; length: number } },
// ) {
//   let { lineHeight, fontSize, height } = element.style
//   if (lineHeight === '') {
//     lineHeight = 1.5
//   }

//   const newHeight = (text.split('<br>').length - 1) * lineHeight * fontSize
//   return height > newHeight ? height : newHeight
// }

function handleContextMenu(e: {
  stopPropagation: () => void
  preventDefault: () => void
  target: any
  offsetY: any
  offsetX: any
}) {
  e.stopPropagation()
  e.preventDefault()

  // 计算菜单相对于编辑器的位移
  let target = e.target
  let top = e.offsetY
  let left = e.offsetX
  while (target instanceof SVGElement) {
    target = target.parentNode
  }

  while (!target.className.includes('editor')) {
    left += target.offsetLeft
    top += target.offsetTop
    target = target.parentNode
  }

  contextMenuStore.showContextMenu({ top, left })
}

// 鼠标选中区域相关
const start = reactive({
  x: 0,
  y: 0,
})
let width = $ref(0)
let height = $ref(0)
let isShowArea = $ref(false)
</script>
<template>
  <div id="editor" class="editor" :style="canvasStyle" @contextmenu="handleContextMenu">
    <Grid />

    <!--页面组件列表展示-->
    <Shape
      v-for="(item, index) in materialsCom"
      :key="item.id"
      :default-style="item.style"
      :style="getShapeStyle(item.style)"
      :element="item"
      :index="index"
      :class="{ lock: item.isLock }"
      :active="item.id === curMaterial?.id"
    >
      <!-- <component
        v-if="item.component === 'v-text' || item.component === 'v-link'"
        class="component"
        :is="Materials['VText']"
        :style="getStyle(item.style)"
        :prop-value="item.propValue"
        :element="item"
        :id="'component' + item.id"
        @input="handleInput"
      /> -->
      <component
        :is="markRaw(Materials[item.component])"
        :id="'component' + item.id"
        class="component"
        :prop-value="item.propValue"
        :element="item"
        :style="getStyle(item.style)"
      />
    </Shape>
    <Area v-show="isShowArea" :start="start" :width="width" :height="height" />
    <!-- 右击菜单 -->
    <ContextMenu />
  </div>
</template>
<style lang="scss" scoped>
.editor {
  position: relative;
  background: #fff;
  margin: auto;
}
</style>
