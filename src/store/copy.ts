/*
 * @Author: liuyue
 * @Date: 2022-11-21 16:12:58
 * @LastEditors: liuyue
 * @LastEditTime:2022-11-21 16:12:58
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { defineStore, storeToRefs } from 'pinia'
import toast from '@/utils/toast'
import { useCurMaterialStore, useMaterial } from '@/store/material'
import { deepCopy } from '@/utils/utils'
import { useContextMenu } from './contextmenu'
import generateID from '@/utils/generateID'

export const useCopy = defineStore('copy', () => {
  const materialStore = useMaterial()
  const curMaterialStore = useCurMaterialStore()
  const { curMaterial, curMaterialIndex } = storeToRefs(useCurMaterialStore())
  const { menuTop, menuLeft } = storeToRefs(useContextMenu())

  let copyData = $ref<any>(null)
  let isCut = $ref(false)

  function copy() {
    if (curMaterialIndex.value === -1) return
    copyData = {
      data: deepCopy(curMaterial.value),
      index: curMaterialIndex.value,
    }
  }

  function paste(isMouse: any) {
    if (!copyData) {
      toast({ message: '请选择组件' })
      return
    }

    const data = copyData.data

    if (isMouse) {
      data.style.top = menuTop
      data.style.left = menuLeft
    } else {
      data.style.top += 10
      data.style.left += 10
    }

    data.id = generateID()

    materialStore.addMaterial({ component: deepCopy(data) })

    if (isCut) {
      copyData = null
      isCut = false
    }
  }

  function cut() {
    if (!curMaterial.value) {
      toast('请选择组件')
      return
    }

    if (copyData) {
      const data = deepCopy(copyData.data)
      const index = copyData.index
      data.id = generateID()
      materialStore.addMaterial({ component: data, index })
      if (curMaterialIndex >= index) {
        // 如果当前组件索引大于等于插入索引，需要加一，因为当前组件往后移了一位
        curMaterialStore.updataCurMaterialIndex()
      }
    }

    copy()
    materialStore.deleteMaterial()
    isCut = true
  }

  return {
    copy,
    paste,
    cut,
  }
})
