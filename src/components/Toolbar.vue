<template>
  <div class="toolbar">
    <div class="toolbar-left">
      <span class="toolbar-title">Visual Drag Demo</span>
    </div>
    <div class="toolbar-right">
      <el-button size="small" @click="handlePreview">预览</el-button>
      <el-button size="small" @click="handleSave">保存</el-button>
      <el-button size="small" @click="handleClear">清空</el-button>
      <el-switch
        v-model="darkMode"
        active-text="暗色"
        inactive-text="亮色"
        @change="toggleDark"
      ></el-switch>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useEditorStore } from '@/store'
import { storeToRefs } from 'pinia'
import { eventBus } from '@/utils/eventBus'

const editorStore = useEditorStore()
const { isDarkMode } = storeToRefs(editorStore)
const darkMode = ref(false)

function handlePreview() {
  eventBus.$emit('preview')
}

function handleSave() {
  localStorage.setItem('canvasData', JSON.stringify(editorStore.componentData))
  localStorage.setItem('canvasStyle', JSON.stringify(editorStore.canvasStyleData))
  eventBus.$emit('save')
}

function handleClear() {
  eventBus.$emit('clearCanvas')
}

function toggleDark(val) {
  editorStore.toggleDarkMode(val)
}

onMounted(() => {
  darkMode.value = isDarkMode.value
})
</script>

<style lang="scss" scoped>
.toolbar {
  height: 64px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  background: var(--main-bg-color);
  border-bottom: 1px solid var(--border-color);

  .toolbar-left {
    .toolbar-title {
      font-size: 18px;
      font-weight: 600;
      color: var(--text-color);
    }
  }

  .toolbar-right {
    display: flex;
    align-items: center;
    gap: 12px;
  }
}
</style>