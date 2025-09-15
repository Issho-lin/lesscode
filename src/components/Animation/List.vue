<!--
 * @Author: linqibin
 * @Date: 2022-11-16 15:09:53
 * @LastEditors: linqibin
 * @LastEditTime: 2022-11-16 16:50:47
 * @Description: 
 * 
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
-->
<script lang="ts" setup>
import animationClassData from './data'

interface IProps {
    show: boolean
}
const props = defineProps<IProps>()
const emit = defineEmits(['close'])
function handleClose() {
    emit('close')
}
</script>
<template>
    <el-drawer :model-value="props.show" @close="handleClose" title="I am the title" :with-header="false"
        direction="ltr">
        <el-tabs>
            <el-tab-pane v-for="item in animationClassData" :key="item.label" :label="item.label">
                <el-scrollbar class="animate-container">
                    <div v-for="animate in item.children" :ref="animate.value" :key="animate.value" class="animate">
                        <div>
                            {{ animate.label }}
                        </div>
                    </div>
                </el-scrollbar>
            </el-tab-pane>
        </el-tabs>
    </el-drawer>
</template>
<style lang="scss" scoped>

</style>