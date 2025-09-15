<!-- eslint-disable @typescript-eslint/no-explicit-any -->
<!--
 * @Author: linqibin
 * @Date: 2022-11-08 10:39:24
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-21 17:20:13
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
-->
<script lang="ts" setup>
import materialsData from '@/materials/data'

interface ITaget {
  dataset: {
    index: string
  }
}

function handleDragStart(e: DragEvent) {
  if (!e.dataTransfer || !e.target) {
    return
  }
  const target = e.target as any as ITaget
  
  e.dataTransfer.setData('index', target.dataset.index)
}
</script>
<template>
  <div class="material-list" @dragstart="handleDragStart">
    <div
      v-for="(item, index) in materialsData"
      :key="index"
      class="list"
      draggable="true"
      :data-index="index"
      :title="item.label"
    >
      <span :class="['iconfont', `icon-${item.icon}`]" />
    </div>
  </div>
</template>
<style lang="scss" scoped>
.material-list {
  height: 65%;
  padding: 10px;
  display: grid;
  grid-gap: 10px 19px;
  grid-template-columns: repeat(auto-fill, 80px);
  grid-template-rows: repeat(auto-fill, 40px);

  .list {
    width: 80px;
    height: 40px;
    border: 1px solid #ddd;
    cursor: grab;
    text-align: center;
    color: #333;
    padding: 2px 5px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;

    &:active {
      cursor: grabbing;
    }

    .iconfont {
      margin-right: 4px;
      font-size: 30px;
      opacity: 0.8;
    }

    .icon-wenben,
    .icon-biaoge {
      font-size: 18px;
    }

    .icon-tupian {
      font-size: 16px;
    }
  }
}
</style>
