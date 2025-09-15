<!--
 * @Author: linqibin
 * @Date: 2022-11-10 15:38:49
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-15 16:49:14
 * @Description: 通用样式修改器
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
-->
<script lang="ts" setup>
import { useCurMaterialStore } from '@/store/material'
import { storeToRefs } from 'pinia'
import { computed, ref } from 'vue'
import { styleData, selectKey, optionMap } from '@/utils/attr'

const activeName = ref('style')

const { curMaterial } = storeToRefs(useCurMaterialStore())

const styleKeys = computed(() => {
  if (curMaterial.value) {
    const curComponentStyleKeys = Object.keys(curMaterial.value.style)

    return styleData.filter((item) => curComponentStyleKeys.includes(item.key))
  }
  return []
})

function onChange() {
  //
}

function isIncludesColor(str: string) {
  return str.toLowerCase().includes('color')
}
</script>
<template>
  <div class="v-common-attr">
    <el-collapse v-model="activeName" accordion @change="onChange">
      <el-collapse-item title="通用样式" name="style">
        <el-form>
          <el-form-item v-for="({ key, label }, index) in styleKeys" :key="index" :label="label">
            <template v-if="!curMaterial" />
            <el-color-picker
              v-else-if="isIncludesColor(key)"
              v-model="curMaterial.style[key]"
              show-alpha
            />
            <el-select
              v-else-if="selectKey.includes(key)"
              v-model="curMaterial.style[key]"
              style="width: 260px"
            >
              <el-option
                v-for="item in optionMap[key]"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
            <el-input
              v-else
              v-model.number="curMaterial.style[key]"
              type="number"
              style="width: 260px"
            />
          </el-form-item>
        </el-form>
      </el-collapse-item>
    </el-collapse>
  </div>
</template>
<style lang="scss" scoped>
.v-common-attr {
  .el-input-group__prepend {
    padding: 0 10px;
  }

  :global(.el-form-item) {
    flex-wrap: wrap;
  }

  :global(.el-form-item__content) {
    flex: unset;
  }

  // :global {
  //     .el-form-item__content {
  //         flex: unset;
  //     }
  // }
}
</style>
