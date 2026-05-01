<template>
  <div class="animation-list">
    <div class="list-title">动画列表</div>
    <div v-if="animations.length === 0" class="empty-tip">暂无动画</div>
    <div v-else class="animation-items">
      <div v-for="(anim, index) in animations" :key="index" class="animation-item">
        <span>{{ anim.value || '动画' }}</span>
        <el-button size="mini" type="danger" @click="handleRemove(index)">删除</el-button>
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

const animations = computed(() => curComponent.value?.animations || [])

function handleRemove(index) {
  editorStore.removeAnimation(index)
  editorStore.recordSnapshot()
}
</script>

<style lang="scss" scoped>
.animation-list {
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

  .animation-items {
    .animation-item {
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