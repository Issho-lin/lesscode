<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import { useMaterial, useCurMaterialStore, usePickedMaterialStore } from '@/store/material'
import { useLayer } from '@/store/layer'
import { useContextMenu } from '@/store/contextmenu'
import { useCopy } from '@/store/copy'

const { curMaterial, curMaterialIndex } = storeToRefs(useCurMaterialStore())
const { menuTop, menuLeft, menuShow } = storeToRefs(useContextMenu())

const materialStore = useMaterial()
const { materialsCom } = storeToRefs(materialStore)

const pickedMaterialStore = usePickedMaterialStore()
const layerStore = useLayer()

const copyStore = useCopy()

function handleMouseUp() {
  // 点击菜单时不取消当前组件的选中状态
  pickedMaterialStore.setPickedMaterial(true)
}
function copy() {
  copyStore.copy()
}
function paste() {
  copyStore.paste(true)
}
function cut() {
  copyStore.cut()
}
function deleteMateria() {
  materialStore.deleteMaterial()
}
function upMaterial() {
  // 上移
  layerStore.upMaterial({
    materialsCom: materialsCom.value,
    curMaterialIndex: curMaterialIndex.value,
  })
}
function downMaterial() {
  // 下移
  layerStore.downMaterial({ curMaterialIndex: curMaterialIndex.value })
}
function topMaterial() {
  // 置顶
  layerStore.topMaterial({
    materialsCom: materialsCom.value,
    curMaterialIndex: curMaterialIndex.value,
  })
}
function bottomMaterial() {
  // 置底
  layerStore.bottomMaterial({ curMaterialIndex: curMaterialIndex.value })
}
</script>

<template>
  <div
    class="contextmenu"
    v-show="menuShow"
    :style="{ top: menuTop + 'px', left: menuLeft + 'px' }"
  >
    <ul @mouseup="handleMouseUp">
      <template v-if="curMaterial">
        <template v-if="!curMaterial.isLock">
          <li @click="copy">复制</li>
          <li @click="paste">粘贴</li>
          <li @click="cut">剪切</li>
          <li @click="deleteMateria">删除</li>
          <li @click="topMaterial">置顶</li>
          <li @click="bottomMaterial">置底</li>
          <li @click="upMaterial">上移</li>
          <li @click="downMaterial">下移</li>
        </template>
      </template>
      <li v-else @click="paste">粘贴</li>
    </ul>
  </div>
</template>

<style lang="scss" scoped>
.contextmenu {
  position: absolute;
  z-index: 1000;

  ul {
    border: 1px solid #e4e7ed;
    border-radius: 4px;
    background-color: #fff;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    box-sizing: border-box;
    margin: 5px 0;
    padding: 6px 0;

    li {
      font-size: 14px;
      padding: 0 20px;
      position: relative;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      color: #606266;
      height: 34px;
      line-height: 34px;
      box-sizing: border-box;
      cursor: pointer;

      &:hover {
        background-color: #f5f7fa;
      }
    }
  }
}
</style>
