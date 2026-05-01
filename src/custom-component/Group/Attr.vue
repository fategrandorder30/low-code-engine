<template>
  <div class="attr-list">
    <CommonAttr></CommonAttr>
  </div>
</template>

<script setup>
import { useEditorStore } from '@/store'
import { storeToRefs } from 'pinia'
import CommonAttr from '@/custom-component/common/CommonAttr.vue'

const editorStore = useEditorStore()
const { curComponent } = storeToRefs(editorStore)
</script>
