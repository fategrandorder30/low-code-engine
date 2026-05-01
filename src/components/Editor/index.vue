<template>
  <div
    id="editor"
    class="editor"
    :class="{ edit: isEdit }"
    :style="{
      ...getCanvasStyleData(canvasStyleData),
      width: getChangeStyleWithScale(canvasStyleData.width) + 'px',
      height: getChangeStyleWithScale(canvasStyleData.height) + 'px',
    }"
    @contextmenu="handleContextMenu"
    @mousedown="handleEditorMouseDown"
  >
    <Grid :is-dark-mode="isDarkMode" />

    <Shape
      v-for="(item, index) in componentData"
      :key="item.id"
      :default-style="item.style"
      :style="getShapeStyleData(item.style)"
      :active="item.id === curComponent?.id"
      :element="item"
      :index="index"
      :class="{ lock: item.isLock }"
    >
      <component
        :is="item.component"
        v-if="item.component.startsWith('SVG')"
        :id="'component' + item.id"
        :style="getSVGStyleData(item.style)"
        class="component"
        :prop-value="item.propValue"
        :element="item"
        :request="item.request"
      />

      <component
        :is="item.component"
        v-else-if="item.component != 'VText'"
        :id="'component' + item.id"
        class="component"
        :style="getComponentStyleData(item.style)"
        :prop-value="item.propValue"
        :element="item"
        :request="item.request"
      />

      <component
        :is="item.component"
        v-else
        :id="'component' + item.id"
        class="component"
        :style="getComponentStyleData(item.style)"
        :prop-value="item.propValue"
        :element="item"
        :request="item.request"
        @input="handleInput"
      />
    </Shape>

    <ContextMenu />
    <MarkLine />
    <Area v-show="isShowArea" :start="start" :width="width" :height="height" />
    <GroupComponentBox v-if="areaData?.components?.length" v-bind="areaData.style" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useEditorStore } from '@/store'
import { storeToRefs } from 'pinia'
import { getStyle, getComponentRotatedStyle, getShapeStyle, getSVGStyle, getCanvasStyle } from '@/utils/style'
import { $, isPreventDrop } from '@/utils/utils'
import { changeStyleWithScale } from '@/utils/translate'
import Grid from './Grid.vue'
import Shape from './Shape.vue'
import ContextMenu from './ContextMenu.vue'
import MarkLine from './MarkLine.vue'
import Area from './Area.vue'
import GroupComponentBox from './GroupComponentBox.vue'

defineProps({
  isEdit: {
    type: Boolean,
    default: true
  }
})

const editorStore = useEditorStore()
const { componentData, curComponent, canvasStyleData, editor, isDarkMode, areaData } = storeToRefs(editorStore)

const svgFilterAttrs = ['width', 'height', 'top', 'left', 'rotate']

const start = ref({ x: 0, y: 0 })
const width = ref(0)
const height = ref(0)
const isShowArea = ref(false)

function getShapeStyleData(style) {
  return getShapeStyle(style)
}

function getCanvasStyleData(data) {
  return getCanvasStyle(data)
}

function getChangeStyleWithScale(val) {
  return changeStyleWithScale(val, canvasStyleData.value.scale)
}

function getComponentStyleData(style) {
  return getStyle(style, svgFilterAttrs)
}

function getSVGStyleData(style) {
  return getSVGStyle(style, svgFilterAttrs)
}

function handleEditorMouseDown(e) {
  if (!curComponent.value || isPreventDrop(curComponent.value.component)) {
    e.preventDefault()
  }

  hideArea()

  const editorEl = document.querySelector('#editor')
  if (!editorEl) return

  const rectInfo = editorEl.getBoundingClientRect()
  const startX = e.clientX
  const startY = e.clientY
  start.value.x = startX - rectInfo.left
  start.value.y = startY - rectInfo.top
  isShowArea.value = true

  const move = (moveEvent) => {
    width.value = Math.abs(moveEvent.clientX - startX)
    height.value = Math.abs(moveEvent.clientY - startY)
    if (moveEvent.clientX < startX) {
      start.value.x = moveEvent.clientX - rectInfo.left
    }
    if (moveEvent.clientY < startY) {
      start.value.y = moveEvent.clientY - rectInfo.top
    }
  }

  const up = (e) => {
    document.removeEventListener('mousemove', move)
    document.removeEventListener('mouseup', up)

    if (e.clientX == startX && e.clientY == startY) {
      hideArea()
      return
    }
    createGroup()
  }

  document.addEventListener('mousemove', move)
  document.addEventListener('mouseup', up)
}

function hideArea() {
  isShowArea.value = false
  width.value = 0
  height.value = 0

  editorStore.setAreaData({
    style: { left: 0, top: 0, width: 0, height: 0 },
    components: []
  })
}

function createGroup() {
  const area = getSelectArea()
  if (area.length <= 1) {
    hideArea()
    return
  }

  let top = Infinity, left = Infinity
  let right = -Infinity, bottom = -Infinity

  area.forEach(component => {
    let style = {}
    if (component.component == 'Group') {
      component.propValue.forEach(item => {
        const rectInfo = $(`#component${item.id}`)?.getBoundingClientRect()
        if (!rectInfo) return
        const editorEl = document.querySelector('#editor')
        if (!editorEl) return
        const editorRect = editorEl.getBoundingClientRect()
        style.left = rectInfo.left - editorRect.left
        style.top = rectInfo.top - editorRect.top
        style.right = rectInfo.right - editorRect.left
        style.bottom = rectInfo.bottom - editorRect.top

        if (style.left < left) left = style.left
        if (style.top < top) top = style.top
        if (style.right > right) right = style.right
        if (style.bottom > bottom) bottom = style.bottom
      })
    } else {
      style = getComponentRotatedStyle(component.style)
    }

    if (style.left < left) left = style.left
    if (style.top < top) top = style.top
    if (style.right > right) right = style.right
    if (style.bottom > bottom) bottom = style.bottom
  })

  start.value.x = left
  start.value.y = top
  width.value = right - left
  height.value = bottom - top

  editorStore.setAreaData({
    style: { left, top, width: width.value, height: height.value },
    components: area
  })

  isShowArea.value = false
}

function getSelectArea() {
  const result = []
  const { x, y } = start.value

  componentData.value.forEach(component => {
    if (component.isLock) return

    const { left, top, width: w, height: h } = getComponentRotatedStyle(component.style)
    if (x <= left && y <= top && left + w <= x + width.value && top + h <= y + height.value) {
      result.push(component)
    }
  })

  return result
}

function handleContextMenu(e) {
  e.stopPropagation()
  e.preventDefault()

  const editorEl = document.querySelector('.editor')
  if (!editorEl) return

  const editorRect = editorEl.getBoundingClientRect()
  let left = e.clientX - editorRect.left
  let top = e.clientY - editorRect.top

  left = left > editorRect.width ? editorRect.width : left
  top = top > editorRect.height ? editorRect.height : top

  editorStore.showContextMenu({ top, left })
}

function handleInput(element, value) {
  editorStore.setShapeStyle({ height: getTextareaHeight(element, value) })
}

function getTextareaHeight(element, text) {
  let { lineHeight, fontSize, height } = element.style
  if (lineHeight === '') {
    lineHeight = 1.5
  }
  const newHeight = (text.split('<br>').length - 1) * lineHeight * (fontSize || canvasStyleData.value.fontSize)
  return height > newHeight ? height : newHeight
}

onMounted(() => {
  editorStore.getEditor()
})
</script>

<style lang="scss" scoped>
.editor {
  position: relative;
  background: #fff;
  margin: auto;

  .lock {
    opacity: 0.5;

    &:hover {
      cursor: not-allowed;
    }
  }
}

.edit {
  .component {
    outline: none;
    width: 100%;
    height: 100%;
  }
}
</style>