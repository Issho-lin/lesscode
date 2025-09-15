<!--
 * @Author: linqibin
 * @Date: 2022-11-11 15:55:48
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-23 15:19:28
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
-->
<script lang="ts" setup>
import { useCurMaterialStore, usePickedMaterialStore } from '@/store/material'
import { reactive } from 'vue'
import { mod360 } from '@/utils/translate'
import { storeToRefs } from 'pinia'
import { useComposeStore } from '@/store/compose'
import calculateComponentPositonAndSize from '@/utils/calculateComponentPositonAndSize'
import { useContextMenu } from '@/store/contextmenu'

interface IProps {
  element: any
  index: number
  active: boolean
  defaultStyle: any
}

const props = defineProps<IProps>()

const pointList = reactive(['lt', 't', 'rt', 'r', 'rb', 'b', 'lb', 'l'])

const angleToCursor = reactive([
  // 每个范围的角度对应的光标
  { start: 338, end: 23, cursor: 'nw' },
  { start: 23, end: 68, cursor: 'n' },
  { start: 68, end: 113, cursor: 'ne' },
  { start: 113, end: 158, cursor: 'e' },
  { start: 158, end: 203, cursor: 'se' },
  { start: 203, end: 248, cursor: 's' },
  { start: 248, end: 293, cursor: 'sw' },
  { start: 293, end: 338, cursor: 'w' },
])

const initialAngle = reactive({
  // 每个点对应的初始角度
  lt: 0,
  t: 45,
  rt: 90,
  r: 135,
  rb: 180,
  b: 225,
  lb: 270,
  l: 315,
})

let cursors = reactive({})

const curMaterialStore = useCurMaterialStore()
const { curMaterial } = storeToRefs(curMaterialStore)

const composeStore = useComposeStore()
const editor = composeStore.editor

const contextMenuStore = useContextMenu()

const pickedMaterialStore = usePickedMaterialStore()

//物料移动
function handleMouseDownOnShape(e: MouseEvent) {
  // e.preventDefault()
  e.stopPropagation()

  pickedMaterialStore.setPickedMaterial(true)

  curMaterialStore.setCurMaterial({
    component: props.element,
    index: props.index,
  })

  contextMenuStore.hideContextMenu()

  if (props.element.isLock) return

  cursors = getCursor() // 根据旋转角度获取光标位置
  const pos = { ...props.defaultStyle }
  const startY = e.clientY
  const startX = e.clientX
  // 如果直接修改属性，值的类型会变为字符串，所以要转为数值型
  const startTop = Number(pos.top)
  const startLeft = Number(pos.left)

  const move = (moveEvent: { clientX: any; clientY: any }) => {
    const curX = moveEvent.clientX
    const curY = moveEvent.clientY
    pos.top = curY - startY + startTop
    pos.left = curX - startX + startLeft

    // 修改当前组件样式
    curMaterialStore.setShapeStyle({
      ...pos,
    })
  }

  const up = () => {
    document.removeEventListener('mousemove', move)
    document.removeEventListener('mouseup', up)
  }

  document.addEventListener('mousemove', move)
  document.addEventListener('mouseup', up)
}

function getCursor() {
  if (!curMaterial.value) {
    return {}
  }

  const rotate = mod360(curMaterial.value.style.rotate) // 取余 360
  const result = {}
  let lastMatchIndex = -1 // 从上一个命中的角度的索引开始匹配下一个，降低时间复杂度

  pointList.forEach((point: string | number) => {
    const angle = mod360(initialAngle[point] + rotate)
    const len = angleToCursor.length
    while (true) {
      lastMatchIndex = (lastMatchIndex + 1) % len
      const angleLimit = angleToCursor[lastMatchIndex]
      if (angle < 23 || angle >= 338) {
        result[point] = 'nw-resize'
        return
      }

      if (angleLimit.start <= angle && angle < angleLimit.end) {
        result[point] = angleLimit.cursor + '-resize'
        return
      }
    }
  })

  return result
}

//物料旋转
function handleRotate(e: MouseEvent) {
  e.preventDefault()
  e.stopPropagation()
  // 初始坐标和初始角度
  const pos = { ...props.defaultStyle }
  const startY = e.clientY
  const startX = e.clientX
  const startRotate = pos.rotate

  // 获取元素中心点位置
  const rect = document.getElementById(`shape${props.index}`)?.getBoundingClientRect()
  if (!rect) {
    return
  }
  const centerX = rect.left + rect.width / 2
  const centerY = rect.top + rect.height / 2

  // 旋转前的角度
  const rotateDegreeBefore = Math.atan2(startY - centerY, startX - centerX) / (Math.PI / 180)

  const move = (moveEvent: { clientX: any; clientY: any }) => {
    const curX = moveEvent.clientX
    const curY = moveEvent.clientY
    // 旋转后的角度
    const rotateDegreeAfter = Math.atan2(curY - centerY, curX - centerX) / (Math.PI / 180)
    // 获取旋转的角度值
    pos.rotate = startRotate + rotateDegreeAfter - rotateDegreeBefore
    // 修改当前组件样式
    curMaterialStore.setShapeStyle({
      ...pos,
    })
  }

  const up = () => {
    document.removeEventListener('mousemove', move)
    document.removeEventListener('mouseup', up)
    cursors = getCursor() // 根据旋转角度获取光标位置
  }

  document.addEventListener('mousemove', move)
  document.addEventListener('mouseup', up)
}

//计算每个小圆点的位置。
function getPointStyle(point: typeof pointList[0]) {
  const { width, height } = props.defaultStyle

  if (!width && !height) {
    return {
      display: 'none'
    }
  }

  const hasT = /t/.test(point)
  const hasB = /b/.test(point)
  const hasL = /l/.test(point)
  const hasR = /r/.test(point)
  let newLeft = 0
  let newTop = 0

  // 四个角的点
  if (point.length === 2) {
    newLeft = hasL ? 0 : width
    newTop = hasT ? 0 : height
  } else {
    // 上下两边的点，宽度居中
    if (hasT || hasB) {
      newLeft = width / 2
      newTop = hasT ? 0 : height
    }

    // 左右两边的点，高度居中
    if (hasL || hasR) {
      newLeft = hasL ? 0 : width
      newTop = Math.floor(height / 2)
    }
  }

  const style = {
    marginLeft: '-4px',
    marginTop: '-4px',
    left: `${newLeft}px`,
    top: `${newTop}px`,
    cursor: cursors[point],
  }

  return style
}

// 点击小圆点时，可以进行放大缩小操作
function handleMouseDownOnPoint(point: any, e: any) {
  e.stopPropagation()
  e.preventDefault()

  const style = { ...props.defaultStyle }

  // 组件宽高比
  const proportion = style.width / style.height

  // 组件中心点
  const center = {
    x: style.left + style.width / 2,
    y: style.top + style.height / 2,
  }

  // 获取画布位移信息
  if (!editor) {
    return
  }
  const editorRectInfo = editor.getBoundingClientRect()

  // 获取 point 与实际拖动基准点的差值 @justJokee
  const pointRect = e.target.getBoundingClientRect()
  // 当前点击圆点相对于画布的中心坐标
  const curPoint = {
    x: Math.round(pointRect.left - editorRectInfo.left + e.target.offsetWidth / 2),
    y: Math.round(pointRect.top - editorRectInfo.top + e.target.offsetHeight / 2),
  }

  // 获取对称点的坐标
  const symmetricPoint = {
    x: center.x - (curPoint.x - center.x),
    y: center.y - (curPoint.y - center.y),
  }

  let isFirst = true

  const needLockProportion = isNeedLockProportion()
  const move = (moveEvent: { clientX: number; clientY: number }) => {
    // 第一次点击时也会触发 move，所以会有“刚点击组件但未移动，组件的大小却改变了”的情况发生
    // 因此第一次点击时不触发 move 事件
    if (isFirst) {
      isFirst = false
      return
    }

    const curPositon = {
      x: moveEvent.clientX - editorRectInfo.left,
      y: moveEvent.clientY - editorRectInfo.top,
    }

    calculateComponentPositonAndSize(point, style, curPositon, proportion, needLockProportion, {
      center,
      curPoint,
      symmetricPoint,
    })

    // 修改当前组件样式
    curMaterialStore.setShapeStyle({
      ...style,
    })
  }

  const up = () => {
    document.removeEventListener('mousemove', move)
    document.removeEventListener('mouseup', up)
  }

  document.addEventListener('mousemove', move)
  document.addEventListener('mouseup', up)
}
function isNeedLockProportion() {
  if (props.element.component !== 'Group') return false
  const ratates = [0, 90, 180, 360]
  for (const component of props.element.propValue) {
    if (!ratates.includes(mod360(parseInt(component.style.rotate, 10)))) {
      return true
    }
  }

  return false
}
</script>
<template>
  <div
    :class="['shape', { active: props.active }]"
    @mousedown="handleMouseDownOnShape"
    :id="'shape' + index"
  >
    <slot />
    <span v-show="props.active" class="iconfont icon-rotate" @mousedown="handleRotate" />
    <template v-if="props.active">
      <div
        v-for="item in pointList"
        :key="item"
        class="shape-point"
        :style="getPointStyle(item)"
        @mousedown="handleMouseDownOnPoint(item, $event)"
      />
    </template>
  </div>
</template>
<style lang="scss" scoped>
.shape {
  position: absolute;

  &:hover {
    cursor: move;
  }
}

.active {
  outline: 1px solid #70c0ff;
  user-select: none;
}

.icon-rotate {
  position: absolute;
  top: -34px;
  left: 50%;
  transform: translateX(-50%);
  cursor: grab;
  color: #59c7f9;
  font-size: 20px;
  font-weight: 600;

  &:active {
    cursor: grabbing;
  }
}

.shape-point {
  position: absolute;
  background: #fff;
  border: 1px solid #59c7f9;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  z-index: 1;
  box-sizing: border-box;
}
</style>
