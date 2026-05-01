<template>
  <div class="event-list">
    <div class="list-title">事件列表</div>
    <div v-if="Object.keys(events).length === 0" class="empty-tip">暂无事件</div>
    <div v-else class="event-items">
      <div v-for="(value, key) in events" :key="key" class="event-item">
        <span>{{ key }}</span>
        <el-button size="mini" type="danger" @click="handleRemove(key)">删除</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useEditorStore } from '@/store'
import { storeToRefs } from 'pinia'

const editorStore = useEditorStore()
const { curComponent } = storeToRefs(editorStore)

const events = computed(() => curComponent.value?.events || {})

function handleRemove(key) {
  editorStore.removeEvent(key)
  editorStore.recordSnapshot()
}
</script>

<style lang="scss" scoped>
.event-list {
  padding: 10px;

  .list-title {
    font-size: 14px;
    font-weight: bold;
    margin-bottom: 12px;
    color: var(--text-color);
  }

  .empty-tip {
    color: var(--placeholder-text-color);
    font-size: 13px;
  }

  .event-items {
    .event-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px;
      margin-bottom: 8px;
      background: var(--secondary-bg-color);
      border-radius: 4px;

      span {
        font-size: 13px;
        color: var(--text-color);
      }
    }
  }
}
</style>