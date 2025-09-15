/*
 * @Author: liuyue
 * @Date: 2022-11-17 15:40:58
 * @LastEditors: liuyue
 * @LastEditTime:2022-11-17 15:40:58
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { defineStore } from 'pinia'
import toast from '@/utils/toast'
import { useMaterial } from '@/store/material'

export const useLayer = defineStore('layer', () => {
  const materialStore = useMaterial()

  function upMaterial({ materialsCom, curMaterialIndex }: any) {
    // 上移图层 index，表示元素在数组中越往后
    if (curMaterialIndex < materialsCom.length - 1) {
      materialStore.swapMaterial(curMaterialIndex, curMaterialIndex + 1)
    } else {
      toast({ message: '已经到顶了' })
    }
  }

  function downMaterial({ curMaterialIndex }: any) {
    // 下移图层 index，表示元素在数组中越往前
    if (curMaterialIndex > 0) {
      materialStore.swapMaterial(curMaterialIndex, curMaterialIndex - 1)
    } else {
      toast({ message: '已经到顶了' })
    }
  }

  function topMaterial({ materialsCom, curMaterialIndex }: any) {
    // 置顶
    if (curMaterialIndex < materialsCom.length - 1) {
      materialStore.swapMaterial(curMaterialIndex, materialsCom.length - 1)
    } else {
      toast({ message: '已经到顶了' })
    }
  }

  function bottomMaterial({ curMaterialIndex }: any) {
    // 置底
    if (curMaterialIndex > 0) {
      materialStore.swapMaterial(curMaterialIndex, 0)
    } else {
      toast({ message: '已经到顶了' })
    }
  }

  return {
    upMaterial,
    downMaterial,
    topMaterial,
    bottomMaterial,
  }
})
