<template>
  <div class="real-time-component-list">
    <div class="list-title">图层列表</div>
    <div class="list-container">
      <div
        v-for="(item, index) in componentData"
        :key="item.id"
        class="list"
        :class="{ active: item.id === curComponent?.id }"
        @click="handleSelect(item, index)"
      >
        {{ item.label }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { useEditorStore } from '@/store'
import { storeToRefs } from 'pinia'

const editorStore = useEditorStore()
const { componentData, curComponent } = storeToRefs(editorStore)

function handleSelect(item, index) {
  editorStore.setCurComponent({ component: item, index })
}
</script>

<style lang="scss" scoped>
.real-time-component-list {
  .list-title {
    padding: 8px;
    font-size: 14px;
    color: var(--text-color);
    border-bottom: 1px solid var(--border-color);
  }

  .list-container {
    overflow: auto;
    max-height: 200px;
  }

  .list {
    padding: 8px 12px;
    font-size: 13px;
    cursor: pointer;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-color);

    &:hover {
      background-color: var(--actived-bg-color);
    }

    &.active {
      color: var(--actived-text-color);
      background-color: var(--actived-bg-color);
    }
  }
}
</style>