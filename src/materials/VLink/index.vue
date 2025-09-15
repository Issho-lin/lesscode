<!--
 * @Author: linqibin
 * @Date: 2022-11-10 08:34:28
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-28 15:09:32
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
-->
<script lang="ts" setup>
import { useCurMaterialStore } from '@/store/material'
import { ref } from 'vue'
import { keycodes } from '@/utils/shortcutKey'

interface IProps {
  propValue: {
    content: string
    href: string
    target: string
  }
  element: any
}

const props = defineProps<IProps>()
let canEdit = ref(false)
let isCtrlDown = ref(false)

const curMaterialStore = useCurMaterialStore()

function handleKeydown(e: { stopPropagation: () => void; keyCode: number }) {
  e.stopPropagation()
  if (e.keyCode === 17) {
    isCtrlDown.value = true
  } else if (isCtrlDown.value && canEdit.value && keycodes.includes(e.keyCode)) {
    e.stopPropagation()
  } else if (e.keyCode === 46) {
    // deleteKey
    e.stopPropagation()
  }
}

function handleKeyup(e: any) {
  if (e.keyCode === 17) {
    isCtrlDown.value = false
  }
}

function handleMousedown(e: { stopPropagation: () => void }) {
  if (canEdit.value) {
    e.stopPropagation()
  }
}

function setEdit() {
  if (props.element.isLock) return
  canEdit.value = true
}

function handleBlur(e: any) {
  const html = e.target.innerHTML
  curMaterialStore.setShapeStyle({
    propValue: {
      content: html || '&nbsp;',
    },
  })

  canEdit.value = false
}
</script>

<template>
  <div class="v-link preview" @keydown="handleKeydown" @keyup="handleKeyup">
    <a
      :contenteditable="canEdit"
      :class="{ canEdit }"
      :tabindex="element.id"
      @dblclick="setEdit"
      @blur="handleBlur"
      @mousedown="handleMousedown"
      ref="text"
      v-html="element.propValue.content"
      :style="{ verticalAlign: element.style.verticalAlign }"
    />
  </div>
</template>

<style lang="scss" scoped>
.v-link {
  width: 100%;
  height: 100%;
  display: table;

  a {
    display: table-cell;
    width: 100%;
    height: 100%;
    outline: none;
  }

  .canEdit {
    cursor: text;
    height: 100%;
  }
}

.preview {
  user-select: none;
}
</style>
