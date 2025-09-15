<!--
 * @Author: linqibin
 * @Date: 2022-11-28 08:53:19
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-29 17:41:36
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
-->
<script lang="ts" setup>
import { onMounted, ref, watchEffect } from 'vue'
import CodeMirror from 'codemirror'
// base style
import 'codemirror/lib/codemirror.css'
// theme css
import 'codemirror/theme/idea.css'
// language
import 'codemirror/mode/vue/vue.js'
// 代码折叠
import 'codemirror/addon/fold/foldgutter.css'
import 'codemirror/addon/fold/foldcode.js'
import 'codemirror/addon/fold/foldgutter.js'
import 'codemirror/addon/fold/brace-fold.js'
import 'codemirror/addon/fold/comment-fold.js'
// 括号匹配
import 'codemirror/addon/edit/matchbrackets.js'

import Clipboard from 'clipboard'

interface IProps {
  code: string
}

const props = defineProps<IProps>()

const codeRef = ref<HTMLTextAreaElement>()
let editor: CodeMirror.EditorFromTextArea | null = null
let copyStatus = ref(false)

onMounted(() => {
  if (!codeRef.value) {
    return
  }
  editor = CodeMirror.fromTextArea(codeRef.value, {
    mode: 'text/html',
    lineNumbers: true,
    theme: 'idea',
    lineWrapping: true,
    foldGutter: true,
    gutters: ['CodeMirror-linenumbers', 'CodeMirror-foldgutter'],
    matchBrackets: true,
    readOnly: true,
  })
  editor.on('change', (ins) => {
    console.log(ins.getValue())
  })

  new Clipboard(document.getElementById('copy') as Element, {
    text: () => {
      if (!editor) {
        return ''
      }
      return editor.getValue()
    },
  }).on('success', () => {
    copyStatus.value = true
    setTimeout(() => {
      copyStatus.value = false
    }, 1000)
  })
})

watchEffect(() => {
  if (!props.code) {
    return
  }
  setTimeout(() => {
    if (editor) {
      editor.setValue(props.code)
    }
  }, 100)
})
</script>
<template>
  <div class="tool">
    <span class="copy" id="copy">{{ copyStatus ? '已复制' : '一键复制' }}</span>
  </div>
  <textarea ref="codeRef" id="code" />
</template>
<style lang="scss">
.CodeMirror {
  height: calc(100% - 34px);
}
.tool {
  font-size: 14px;
  cursor: pointer;
  text-align: right;
  margin-bottom: 10px;
  line-height: 24px;
}
</style>
