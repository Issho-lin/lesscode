/*
 * @Author: liuyue
 * @Date: 2022-11-09 10:45:05
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-28 12:00:16
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { IMaterial } from '@/materials/data'
import { sin, cos } from '@/utils/translate'

export function getStyle(
  style: IMaterial['style'],
  filter: string[] = ['width', 'height', 'top', 'left', 'rotate'],
) {
  const needUnit = [
    'fontSize',
    'width',
    'height',
    'top',
    'left',
    'borderWidth',
    'letterSpacing',
    'borderRadius',
  ]

  const result: any = {}
  Object.keys(style)
    .filter((key) => !filter.includes(key))
    .forEach((key) => {
      if (key !== 'rotate') {
        result[key] = style[key]
        if (needUnit.includes(key) && typeof result[key] === 'number') {
          result[key] += 'px'
        }
      } else {
        result.transform = key + '(' + style[key] + 'deg)'
      }
    })

  return result
}

export function getShapeStyle(style: IMaterial['style']) {
  const result = {} as any as IMaterial['style']
  ;['width', 'height', 'top', 'left', 'rotate'].forEach((attr) => {
    if (attr !== 'rotate' && style[attr] !== undefined) {
      result[attr] = style[attr] + 'px'
    } else {
      result.transform = 'rotate(' + style[attr] + 'deg)'
    }
  })
  return result
}

// 获取一个组件旋转 rotate 后的样式
export function getComponentRotatedStyle(style: {
  rotate: number
  width: number
  height: number
  left: number
  right: any
  top: number
  bottom: any
}) {
  style = { ...style }
  if (style.rotate !== 0) {
    const newWidth = style.width * cos(style.rotate) + style.height * sin(style.rotate)
    const diffX = (style.width - newWidth) / 2 // 旋转后范围变小是正值，变大是负值
    style.left += diffX
    style.right = style.left + newWidth

    const newHeight = style.height * cos(style.rotate) + style.width * sin(style.rotate)
    const diffY = (newHeight - style.height) / 2 // 始终是正
    style.top -= diffY
    style.bottom = style.top + newHeight

    style.width = newWidth
    style.height = newHeight
  } else {
    style.bottom = style.top + style.height
    style.right = style.left + style.width
  }

  return style
}
