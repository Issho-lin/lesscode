<!--
 * @Author: linqibin
 * @Date: 2022-11-08 08:38:20
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-24 14:39:51
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
-->
<script lang="ts" setup>
import { Toolbar, Editor, Materials, AttrPanel } from '@/components'
import materialsData from '@/materials/data'
import { deepCopy, generateID } from '@/utils/utils'
import { useMaterial, usePickedMaterialStore, useCurMaterialStore } from '@/store/material'
import { useComposeStore } from '@/store/compose'
import { useContextMenu } from '@/store/contextmenu'

const materialStore = useMaterial()
const composeStore = useComposeStore()
const pickedMaterialStore = usePickedMaterialStore()
const curMaterialStore = useCurMaterialStore()
const contextmenuStore = useContextMenu()

function handleDrop(e: DragEvent) {
  e.preventDefault()
  e.stopPropagation()
  if (!e.dataTransfer) {
    return
  }
  const editor = composeStore.editor
  if (!editor) {
    return
  }
  const index = e.dataTransfer.getData('index')
  const rectInfo = editor.getBoundingClientRect()

  if (index) {
    const component = deepCopy(materialsData[+index])
    component.style.top = e.clientY - rectInfo.y
    component.style.left = e.clientX - rectInfo.x
    component.id = generateID()
    materialStore.addMaterial({ component })
  }
}

function handleDragOver(e: DragEvent) {
  e.preventDefault()
  if (!e.dataTransfer) {
    return
  }
  e.dataTransfer.dropEffect = 'copy'
}

function handleMousedown(e: MouseEvent) {
  e.stopPropagation()
  pickedMaterialStore.setPickedMaterial(false)
}

function handleMouseup(e: MouseEvent) {
  if (!pickedMaterialStore.pickedMaterial) {
    curMaterialStore.setCurMaterial({ component: null, index: -1 })
  }
  if (e.button !== 2) {
    //关闭右键菜单
    contextmenuStore.hideContextMenu()
  }
}

// 用保存的数据恢复画布
// function restore() {
//   const materialsCom = localStorage.getItem('materialsCom')
//   const canvasStyleData = localStorage.getItem('canvasStyleData')
//   if (materialsCom) {
//     materialStore.setMaterial(JSON.parse(materialsCom))
//     // $patch修改数组，ref可以修改，但是会变成对象的形式，reactive改不了
//     // ref基本类型可以修改，ref和reactive对象也可以修改
//     // materialStore.$patch({
//     //   materialsCom: JSON.parse(materialsCom)
//     // })
//     // materialStore.$patch({
//     //   count: { num: 10 }
//     // })
//   }
//   if (canvasStyleData) {
//     canvasStore.setCanvasData(JSON.parse(canvasStyleData))
//   }
// }

// restore()

</script>
<template>
  <div class="home">
    <Toolbar />
    <main>
      <!-- 左侧组件列表 -->
      <section class="left">
        <Materials />
      </section>
      <!-- 中间画布 -->
      <section class="center">
        <div
          class="canvas"
          @drop="handleDrop"
          @dragover="handleDragOver"
          @mousedown="handleMousedown"
          @mouseup="handleMouseup"
        >
          <Editor />
        </div>
      </section>
      <section class="right">
        <AttrPanel />
      </section>
    </main>
  </div>
</template>
<style lang="scss" scoped>
.home {
  height: 100vh;
  background: #fff;

  main {
    height: calc(100% - 64px);
    position: relative;

    .left {
      position: absolute;
      height: 100%;
      width: 200px;
      left: 0;
      top: 0;
    }

    .right {
      position: absolute;
      height: 100%;
      width: 288px;
      right: 0;
      top: 0;
    }

    .center {
      margin-left: 200px;
      margin-right: 288px;
      background: #f5f5f5;
      height: 100%;
      overflow: auto;
      padding: 20px;
      box-sizing: border-box;

      .canvas {
        width: 100%;
        height: 100%;
        overflow: auto;
      }
    }
  }
}
</style>
