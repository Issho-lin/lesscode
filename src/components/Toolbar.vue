<script lang="ts" setup>
import { useCanvasStore } from '@/store/canvas'
import { useMaterial } from '@/store/material'
import { ElMessage } from 'element-plus'
import { storeToRefs } from 'pinia'
import CodeGenerator from '@/utils/generateCode'
import Code from './Code.vue'
import { ref } from 'vue'

const canvasStore = useCanvasStore()
const { canvasStyleData } = storeToRefs(canvasStore)

const materialsStore = useMaterial()
const { materialsCom } = storeToRefs(materialsStore)

const code = ref<string>('')
const showCode = ref<boolean>(false)

function handleSave() {
  localStorage.setItem('materialsCom', JSON.stringify(materialsCom.value))
  localStorage.setItem('canvasStyleData', JSON.stringify(canvasStyleData.value))
  ElMessage({
    message: '保存成功',
    type: 'success',
  })
}

function handlePreview() {
  window.open('/preview')
}

function generateCode() {
  showCode.value = true
  const generator = new CodeGenerator(materialsCom.value)
  code.value = generator.generateCode()
}

function handleClose() {
  showCode.value = false
}
</script>
<template>
  <div class="toolbar">
    <div class="left">
      <el-button>JSON</el-button>
      <el-button>撤销</el-button>
      <el-button>清空画布</el-button>
      <!-- <label for="input" class="insert">
        插入图片
        <input id="input" type="file" hidden>
      </label> -->

      <div class="canvas-config">
        <span>画布大小</span>
        <el-input v-model="canvasStyleData.width" class="w-80" placeholder="w" />
        <span>*</span>
        <el-input v-model="canvasStyleData.height" class="w-80" placeholder="h" />
      </div>
      <div class="canvas-config">
        <span>画布比例</span>
        <el-input v-model="canvasStyleData.scale" class="w-120">
          <template #append> % </template>
        </el-input>
      </div>
    </div>
    <div class="right">
      <el-button style="margin-left: 10px" @click="handlePreview"> 预览 </el-button>
      <el-button style="margin-left: 10px" @click="generateCode"> 出码 </el-button>
      <el-button type="primary" @click="handleSave"> 保存 </el-button>
    </div>
    <el-drawer :model-value="showCode" @close="handleClose" size="50%" :with-header="false">
      <Code :code="code" />
    </el-drawer>
  </div>
</template>
<style lang="scss" scoped>
.toolbar {
  padding: 15px 20px;
  white-space: nowrap;
  overflow-x: auto;
  background: #fff;
  border-bottom: 1px solid #ddd;
  display: flex;
  justify-content: space-between;

  :global(.el-button) {
    font-size: 12px;
  }

  .insert {
    display: inline-block;
    line-height: 1;
    white-space: nowrap;
    cursor: pointer;
    background: #fff;
    border: 1px solid #dcdfe6;
    color: #606266;
    appearance: none;
    text-align: center;
    box-sizing: border-box;
    outline: 0;
    margin: 0;
    transition: 0.1s;
    font-weight: 500;
    padding: 9px 15px;
    font-size: 12px;
    border-radius: 3px;
    margin-left: 10px;

    &:active {
      color: #3a8ee6;
      border-color: #3a8ee6;
      outline: 0;
    }

    &:hover {
      background-color: #ecf5ff;
      color: #3a8ee6;
    }
  }

  .canvas-config {
    display: inline-block;
    margin-left: 10px;
    font-size: 14px;
    color: #606266;

    .w-80 {
      width: 80px;
      margin-left: 10px;
    }

    .w-120 {
      width: 120px;
      margin-left: 10px;
    }

    span {
      margin-left: 10px;
    }
  }
}
</style>
