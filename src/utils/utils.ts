/*
 * @Author: liuyue
 * @Date: 2022-11-09 09:14:43
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-25 16:35:40
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { nanoid } from 'nanoid'

export function deepCopy<T>(target: T): T {
  if (typeof target === 'object') {
    const result: any = Array.isArray(target) ? [] : {}
    for (const key in target) {
      if (typeof target[key] === 'object') {
        result[key] = deepCopy(target[key])
      } else {
        result[key] = target[key]
      }
    }
    return result
  }
  return target
}


export function $(selector: string) {
  return document.querySelector(selector)
}

// 主要用于 Vue 的 diff 算法，为每个元素创建一个独一无二的 ID
export function generateID() {
  return nanoid()
}


export const fileToDataUrl = (file: File) => {
  return new Promise<string | ArrayBuffer | null>((resolve) => {
    const reader = new FileReader()
    reader.addEventListener('load', () => {
      resolve(reader.result)
    })
    reader.readAsDataURL(file)
  })
}

// 下划线转换驼峰
export function toHump(name: string) {
  return name.replace(/\_(\w)/g, function(all, letter) {
      return letter.toUpperCase()
  })
}
// 驼峰转换下划线
export function toLine(name: string) {
return name.replace(/([A-Z])/g, '_$1').toLowerCase()
}