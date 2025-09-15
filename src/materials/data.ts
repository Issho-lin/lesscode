/*
 * @Author: linqibin
 * @Date: 2022-11-08 14:57:13
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-28 15:11:41
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import imgPlaceholder from '@/assets/img.svg'

// 公共样式
export const commonStyle = {
  rotate: 0,
  opacity: 1,
  left: 0,
  top: 0,
  transform: 'unset',
}
// 公共属性
export const commonAttr = {
  id: '',
  animations: [],
  events: {},
  groupStyle: {}, // 当一个组件成为 Group 的子组件时使用
  isLock: false, // 是否锁定组件
  collapseName: 'style', // 编辑组件时记录当前使用的是哪个折叠面板，再次回来时恢复上次打开的折叠面板，优化用户体验
  linkage: {
    duration: 0, // 过渡持续时间
    data: [
      // 组件联动
      {
        id: '', // 联动的组件 id
        label: '', // 联动的组件名称
        event: '', // 监听事件
        style: [{ key: '', value: '' }], // 监听的事件触发时，需要改变的属性
      },
    ],
  },
}
// 编辑器左侧组件列表
const list = [
  {
    component: 'VText',
    label: '文字',
    propValue: {
      content: '双击编辑文字',
    },
    icon: 'text',
    tag: 'div',
    form: false,
    style: {
      width: 200,
      height: 28,
      fontSize: '',
      fontWeight: 400,
      lineHeight: '',
      letterSpacing: 0,
      textAlign: '',
      color: '',
    },
  },
  {
    component: 'VButton',
    label: '按钮',
    propValue: {
      content: '按钮',
    },
    icon: 'button',
    tag: 'el-button',
    form: false,
    style: {
      width: 100,
      height: 34,
      borderWidth: 1,
      borderColor: '',
      borderRadius: '',
      fontSize: '',
      fontWeight: 400,
      lineHeight: '',
      letterSpacing: 0,
      textAlign: '',
      color: '',
      backgroundColor: '',
    },
  },
  {
    component: 'VTable',
    label: '表格',
    icon: 'table',
    tag: 'el-table',
    form: false,
    propValue: {
      data: [
        ['表头1', '表头2', '表头3'],
        ['内容1', '内容2', '内容3'],
      ],
      stripe: true,
      thBold: true,
    },
    style: {
      width: 600,
      height: 200,
      fontSize: '',
      fontWeight: 400,
      textAlign: 'center',
      color: '',
      backgroundColor: 'rgba(255, 255, 255, 1)',
    },
  },
  {
    component: 'VInput',
    label: '输入框',
    icon: 'input',
    tag: 'el-input',
    form: true,
    propValue: {
      value: '',
      placeholder: '请输入',
    },
    style: {
      width: 192,
      height: 32,
      fontSize: 14,
      fontWeight: 400,
      textAlign: 'center',
      color: '',
      backgroundColor: 'rgba(255, 255, 255, 1)',
    },
  },
  {
    component: 'VImg',
    label: '图片',
    icon: 'img',
    tag: 'img',
    form: false,
    propValue: {
      src: imgPlaceholder,
    },
    style: {
      width: 120,
      height: 120,
      borderRadius: 4,
      objectFit: 'cover',
    },
  },
  {
    component: 'VLink',
    label: '超链接',
    tag: 'a',
    form: false,
    propValue: {
      content: '这是一个超链接',
      href: '',
      target: '_blank',
    },
    icon: 'link',
    style: {
      width: 200,
      height: 28,
      fontSize: '',
      fontWeight: 400,
      lineHeight: '',
      letterSpacing: 0,
      textAlign: '',
      color: '',
    },
  },
  {
    component: 'VVideo',
    label: '视频',
    icon: 'video',
    tag: 'video',
    form: false,
    propValue: {
      // src: 'https://player.alicdn.com/video/editor.mp4',
      src: 'https://fusion.alicdn.com/images/page-1.mp4',
      autoplay: false,
      controls: true,
      muted: false,
      loop: false,
      poster: '',
    },
    style: {
      width: 600,
      height: 337,
      borderRadius: 4,
      objectFit: 'cover',
    },
  },
  {
    component: 'VSwitch',
    label: '开关',
    icon: 'switch',
    tag: 'el-switch',
    form: true,
    propValue: {
      size: 'default',
      activeText: '',
      inactiveText: '',
      value: false,
      activeColor: '',
      inactiveColor: '',
    },
  },
]

const materialData = list.map((item) => ({
  ...commonAttr,
  ...item,
  style: {
    ...commonStyle,
    ...item.style,
  },
}))

export default materialData

export type IMaterials = typeof materialData

export type IMaterial = IMaterials[0]
