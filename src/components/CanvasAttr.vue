<template>
  <div class="canvas-attr">
    <div class="attr-title">画布属性</div>
    <el-form label-width="80px" size="small">
      <el-form-item label="宽度">
        <el-input-number v-model="canvasStyle.width" :min="1" @change="updateCanvasStyle" />
      </el-form-item>
      <el-form-item label="高度">
        <el-input-number v-model="canvasStyle.height" :min="1" @change="updateCanvasStyle" />
      </el-form-item>
      <el-form-item label="背景色">
        <el-color-picker v-model="canvasStyle.background" @change="updateCanvasStyle" />
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { reactive, watch } from 'vue'
import { useEditorStore } from '@/store'
import { storeToRefs } from 'pinia'

const editorStore = useEditorStore()
const { canvasStyleData } = storeToRefs(editorStore)

const canvasStyle = reactive({
  width: 1200,
  height: 740,
  background: '#fff'
})

watch(canvasStyleData, (newVal) => {
  Object.assign(canvasStyle, newVal)
}, { immediate: true })

function updateCanvasStyle() {
  editorStore.setCanvasStyle({ ...canvasStyle })
}
</script>

<style lang="scss" scoped>
.canvas-attr {
  padding: 10px;

  .attr-title {
    font-size: 14px;
    font-weight: bold;
    margin-bottom: 12px;
    color: var(--text-color);
  }
}
</style>