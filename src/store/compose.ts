/*
 * @Author: linqibin
 * @Date: 2022-11-11 15:40:13
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-16 15:34:55
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'
// import { $ } from '@/utils/utils'

export const useComposeStore = defineStore('compose', () => {
  const editor = ref<Element | null>(null)
  function getEditor() {
    editor.value = document.querySelector('#editor')
  }

  return {
    editor,
    getEditor,
  }
})

export const useAreaDataStore = defineStore('areaData', () => {
  const areaData = ref({
    // 选中区域包含的组件以及区域位移信息
    style: {
      top: 0,
      left: 0,
      width: 0,
      height: 0,
    },
    components: [],
  })

  function setAreaData(data: {
    style: { top: number; left: number; width: number; height: number }
    components: never[]
  }) {
    areaData.value = data
  }
  return {
    areaData,
    setAreaData,
  }
})
