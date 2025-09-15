/*
 * @Author: linqibin
 * @Date: 2022-11-07 14:48:20
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-16 15:45:20
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<Record<string, unknown>, Record<string, unknown>, any>
  export default component
}

declare module 'element-plus/dist/locale/zh-cn.min.js'

declare function $ref<T>(target: T): T