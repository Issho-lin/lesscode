/*
 * @Author: linqibin
 * @Date: 2022-11-08 11:14:46
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-24 14:37:41
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { defineStore } from 'pinia'
import { computed, reactive } from 'vue'

export interface ICanvasStyle {
  width: number
  height: number
  scale: number
  color: string
  opacity: number
  background: string
  fontSize: number
}

export const useCanvasStore = defineStore('canvas', () => {
  const localData = localStorage.getItem('canvasStyleData')
  const initData = {
    width: 1200,
    height: 740,
    scale: 100,
    color: '#000',
    opacity: 1,
    background: '#fff',
    fontSize: 14,
  }
  const canvasStyleData = reactive<ICanvasStyle>(
    localData ? JSON.parse(localData) : initData,
  )

  const canvasStyle = computed(() => {
    const { color, opacity, background, fontSize, scale, width, height } = canvasStyleData
    return {
      color,
      opacity,
      background,
      fontSize: fontSize + 'px',
      width: width * (Math.floor(scale) / 100) + 'px',
      height: height * (Math.floor(scale) / 100) + 'px',
    }
  })

  function setCanvasData(value: ICanvasStyle) {
    Object.assign(canvasStyleData, value)
  }
  return {
    canvasStyleData,
    setCanvasData,
    canvasStyle,
  }
})
