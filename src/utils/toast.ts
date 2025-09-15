/*
 * @Author: liuyue
 * @Date: 2022-11-17 16:03:47
 * @LastEditors: liuyue
 * @LastEditTime: 2022-11-18 09:55:38
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { ElMessage } from 'element-plus'

export default function toast({ message = '', type = 'error', duration = 1200 }: any) {
  ElMessage({
    message,
    type,
    duration,
    center: true,
  })
}
