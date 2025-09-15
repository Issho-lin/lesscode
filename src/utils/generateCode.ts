/*
 * @Author: linqibin
 * @Date: 2022-11-25 14:54:52
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-28 16:25:53
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { vueTemplate } from '@/template/main'
import prettier from 'prettier/standalone'
import parserHtml from 'prettier/parser-html'
import parserBabel from 'prettier/parser-babel'
import parserCss from 'prettier/parser-postcss'
import { getShapeStyle } from '@/utils/style'
import { toHump, toLine } from '@/utils/utils'
import type { TMaterial } from '@/store/material'

type TData = TMaterial & { varName?: string }
export default class CodeGenerator {
  private data: TData[] = []
  constructor(data: TMaterial[]) {
    this.data = data.map((item) => {
      if (item.form && item.propValue.value !== undefined) {
        const idx = data.filter((i) => i.tag === item.tag).findIndex((i) => i === item)
        return {
          ...item,
          varName: toHump(item.tag.replace('-', '_')) + 'Val' + idx,
        }
      }
      return item
    })
  }
  generateCode(template: string = vueTemplate) {
    const element = this.generateElement()
    const script = this.generateScript()
    const style = this.generateStyle()
    const code = this.replaceStyle(
      this.replaceScript(this.replaceHtml(template, element), script),
      style,
    )
    return prettier.format(code, {
      parser: 'vue',
      plugins: [parserHtml],
      vueIndentScriptAndStyle: true,
    })
  }

  //   ----------------html start-------------------------------------
  replaceHtml(template: string, html: string) {
    return template.replaceAll('<!-- htmlTemplate -->', html)
  }
  formatStyle(style: any) {
    return Object.keys(style)
      .map((key) => `${key}:${style[key]};`)
      .join('')
  }
  generateElement() {
    return this.data
      .map((item) => {
        const element = this.generateAttr(item)
        const html = `<div :class="['component', 'c${item.id}-wrapper']">${element}</div>`
        return html
      })
      .join('')
  }
  generateAttr({ form, propValue, varName, tag }: TData) {
    let attrs = ''
    if (form) {
      Object.keys(propValue)
        .filter((key) => key !== 'content')
        .forEach((key) => {
          if (key === 'value') {
            attrs += `v-model="${varName}"`
          } else {
            attrs += `${typeof propValue[key] !== 'string' ? ':' : ''}${toLine(key).replaceAll(
              '_',
              '-',
            )}="${propValue[key]}" `
          }
        })
    } else {
      Object.keys(propValue)
        .filter((key) => key !== 'content')
        .forEach((key) => {
          attrs += `${typeof propValue[key] !== 'string' ? ':' : ''}${toLine(key).replaceAll(
            '_',
            '-',
          )}="${propValue[key]}" `
        })
    }
    if (propValue.content) {
      return `<${tag} ${attrs}>${propValue.content}</${tag}>`
    }
    return `<${tag} ${attrs}/>`
  }
  //   ----------------html end-------------------------------------

  // --------------------------------script start------------------------------------
  replaceScript(template: string, script: string) {
    return template.replaceAll('// scriptTemplate', script)
  }
  generateScript() {
    let importLine = '',
      varLine = '',
      functionLine = '',
      hasReactive = false,
      hasRef = false
    this.data.forEach((item) => {
      const { form, propValue, varName } = item
      if (form && typeof propValue === 'object') {
        const { value } = propValue
        if (typeof value === 'object') {
          hasReactive = true
          varLine += `const ${varName} = reactive(${value});`
        } else {
          hasRef = true
          varLine += `const ${varName} = ref(${typeof value === 'string' ? `'${value}'` : value});`
        }
      }
    })
    const lifeCycleImport = 'onMounted, onUpdated, onUnmounted'
    importLine += `import { ${lifeCycleImport}${hasReactive ? ', reactive' : ''}${
      hasRef ? ', ref' : ''
    } } from 'vue';`
    functionLine += `
    onMounted(() => {
      // the component is now mounted.
    });
    onUpdated(() => {
      // the component is now updated.
    });
    onUnmounted(() => {
      // the component is now unmounted.
    });
    `
    return prettier.format(importLine + varLine + functionLine, {
      semi: false,
      parser: 'babel',
      plugins: [parserBabel],
    })
  }
  // --------------------------------script end------------------------------------

  // --------------------------------style start-----------------------------------
  replaceStyle(template: string, style: string) {
    return template.replaceAll('// styleTemplate', style)
  }
  generateStyle() {
    const style = this.data
      .map((item) => {
        return `
      .c${item.id}-wrapper {
        ${this.formatStyle(getShapeStyle(item.style))}
      }
      `
      })
      .join('')
    return prettier.format(style, {
      parser: 'css',
      plugins: [parserCss],
    })
  }
  // --------------------------------style end-------------------------------------
}
