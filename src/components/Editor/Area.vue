<script lang="ts" setup>
import { computed } from 'vue'

interface IProps {
    start: {
        x: number
        y: number
    }
    width: number
    height: number
}

const props = defineProps<IProps>()

const style = computed(() => {
    return {
        left: props.start.x + 'px',
        top: props.start.y + 'px',
        width: props.width + 'px',
        height: props.height + 'px',
    }
})
</script>
<template>
    <div class="area" :style="style" />
</template>
<style lang="scss" scoped>
.area {
    border: 1px solid #70c0ff;
    position: absolute;
}
</style>