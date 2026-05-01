<template>
  <div
    v-show="menuShow"
    class="contextmenu"
    :style="{ top: menuTop + 'px', left: menuLeft + 'px' }"
  >
    <ul @mouseup="handleMouseUp">
      <template v-if="curComponent">
        <template v-if="!curComponent.isLock">
          <li @click="handleCopy">复制</li>
          <li @click="handlePaste">粘贴</li>
          <li @click="handleCut">剪切</li>
          <li @click="handleDelete">删除</li>
          <li @click="handleLock">锁定</li>
          <li @click="handleTopComponent">置顶</li>
          <li @click="handleBottomComponent">置底</li>
          <li @click="handleUpComponent">上移</li>
          <li @click="handleDownComponent">下移</li>
        </template>
        <li v-else @click="handleUnlock">解锁</li>
      </template>
      <li v-else @click="handlePaste">粘贴</li>
    </ul>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useEditorStore } from '@/store'
import { storeToRefs } from 'pinia'

const editorStore = useEditorStore()
const { menuTop, menuLeft, menuShow, curComponent } = storeToRefs(editorStore)

function handleMouseUp() {
  editorStore.setClickComponentStatus(true)
}

function handleCopy() {
  editorStore.copy()
}

function handlePaste() {
  editorStore.paste(true)
  editorStore.recordSnapshot()
}

function handleCut() {
  editorStore.cut()
}

function handleDelete() {
  editorStore.deleteComponent()
  editorStore.recordSnapshot()
}

function handleLock() {
  editorStore.lock()
}

function handleUnlock() {
  editorStore.unlock()
}

function handleUpComponent() {
  editorStore.upComponent()
  editorStore.recordSnapshot()
}

function handleDownComponent() {
  editorStore.downComponent()
  editorStore.recordSnapshot()
}

function handleTopComponent() {
  editorStore.topComponent()
  editorStore.recordSnapshot()
}

function handleBottomComponent() {
  editorStore.bottomComponent()
  editorStore.recordSnapshot()
}
</script>

<style lang="scss" scoped>
.contextmenu {
  position: absolute;
  z-index: 1000;

  ul {
    border: 1px solid #e4e7ed;
    border-radius: 4px;
    background-color: #fff;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    box-sizing: border-box;
    margin: 5px 0;
    padding: 6px 0;

    li {
      font-size: 14px;
      padding: 0 20px;
      position: relative;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      color: #606266;
      height: 34px;
      line-height: 34px;
      box-sizing: border-box;
      cursor: pointer;

      &:hover {
        background-color: #f5f7fa;
      }
    }
  }
}
</style>