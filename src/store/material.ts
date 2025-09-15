/*
 * @Author: linqibin
 * @Date: 2022-11-10 08:50:50
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-25 14:56:55
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { defineStore } from 'pinia'
import { reactive, ref } from 'vue'
import type { IMaterial } from '@/materials/data'
import { storeToRefs } from 'pinia'

export type TMaterial = IMaterial & { id: string }
interface IComp {
  component: TMaterial
  index?: number
}

export const useMaterial = defineStore('materials', () => {
  const localData = localStorage.getItem('materialsCom')
  const materialsCom = reactive<TMaterial[]>(localData ? JSON.parse(localData) : [])
  const { curMaterial, curMaterialIndex } = storeToRefs(useCurMaterialStore())

  function addMaterial({ component, index }: IComp) {
    if (index !== undefined) {
      materialsCom.splice(index, 0, component)
    } else {
      materialsCom.push(component)
    }
  }

  function setMaterial(data: TMaterial[]) {
    materialsCom.splice(0, materialsCom.length - 1, ...data)
  }

  function deleteMaterial(index?: any) {
    if (index === undefined) {
      index = curMaterialIndex.value
    }

    if (index === curMaterialIndex.value) {
      curMaterial.value = null
      curMaterialIndex.value = -1
    }

    materialsCom.splice(index, 1)
  }

  function swapMaterial(origin: string | number, target: string | number) {
    const temp = materialsCom[origin]
    materialsCom[origin] = materialsCom[target]
    materialsCom[target] = temp
  }

  return {
    materialsCom,
    addMaterial,
    deleteMaterial,
    swapMaterial,
    setMaterial,
  }
})

interface ICurComp {
  component: TMaterial | null
  index: number
}

interface pos {
  top?: number
  left?: number
  width?: number
  height?: number
  rotate?: number
  propValue?: any
}

export const useCurMaterialStore = defineStore('curMaterial', () => {
  const curMaterial = ref<TMaterial | null>(null)
  const curMaterialIndex = ref<number>(-1)

  function setCurMaterial({ component, index }: ICurComp) {
    curMaterial.value = component
    curMaterialIndex.value = index
  }

  function setShapeStyle({ top, left, width, height, rotate, propValue }: pos) {
    if (!curMaterial.value) {
      return
    }
    if (top) curMaterial.value.style.top = top
    if (left) curMaterial.value.style.left = left
    if (width) curMaterial.value.style['width'] = width
    if (height) curMaterial.value.style['height'] = height
    if (rotate) curMaterial.value.style.rotate = rotate
    if (propValue) {
      if (typeof curMaterial.value.propValue === 'object') {
        curMaterial.value.propValue = {
          ...curMaterial.value.propValue,
          ...propValue,
        }
      } else {
        curMaterial.value.propValue = propValue
      }
    }
  }

  function updataCurMaterialIndex() {
    curMaterialIndex.value++
  }

  return {
    curMaterial,
    curMaterialIndex,
    setCurMaterial,
    setShapeStyle,
    updataCurMaterialIndex,
  }
})

export const usePickedMaterialStore = defineStore('pickMaterial', () => {
  const pickedMaterial = ref(false)

  function setPickedMaterial(status: boolean) {
    pickedMaterial.value = status
  }

  return {
    pickedMaterial,
    setPickedMaterial,
  }
})
