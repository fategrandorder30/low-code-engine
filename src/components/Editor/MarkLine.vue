<template>
  <div class="mark-line">
    <div
      v-for="line in lines"
      v-show="lineStatus[line] || false"
      :key="line"
      :ref="el => lineRefs[line] = el"
      class="line"
      :class="line.includes('x') ? 'xline' : 'yline'"
    ></div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import { useEditorStore } from '@/store'
import { storeToRefs } from 'pinia'
import { getComponentRotatedStyle } from '@/utils/style'
import { eventBus } from '@/utils/eventBus'

const editorStore = useEditorStore()
const { curComponent, componentData } = storeToRefs(editorStore)

const lines = ['xt', 'xc', 'xb', 'yl', 'yc', 'yr']
const diff = 3
const lineStatus = reactive({
  xt: false,
  xc: false,
  xb: false,
  yl: false,
  yc: false,
  yr: false,
})

const lineRefs = reactive({})

function hideLine() {
  Object.keys(lineStatus).forEach(line => {
    lineStatus[line] = false
  })
}

function showLine(isDownward, isRightward) {
  const components = componentData.value
  if (!curComponent.value) return

  const curComponentStyle = getComponentRotatedStyle(curComponent.value.style)
  const curComponentHalfwidth = curComponentStyle.width / 2
  const curComponentHalfHeight = curComponentStyle.height / 2

  hideLine()
  components.forEach(component => {
    if (component == curComponent.value) return
    const componentStyle = getComponentRotatedStyle(component.style)
    const { top, left, bottom, right } = componentStyle
    const componentHalfwidth = componentStyle.width / 2
    const componentHalfHeight = componentStyle.height / 2

    const conditions = {
      top: [
        { isNearly: isNearly(curComponentStyle.top, top), line: 'xt', dragShift: top, lineShift: top },
        { isNearly: isNearly(curComponentStyle.bottom, top), line: 'xt', dragShift: top - curComponentStyle.height, lineShift: top },
        { isNearly: isNearly(curComponentStyle.top + curComponentHalfHeight, top + componentHalfHeight), line: 'xc', dragShift: top + componentHalfHeight - curComponentHalfHeight, lineShift: top + componentHalfHeight },
        { isNearly: isNearly(curComponentStyle.top, bottom), line: 'xb', dragShift: bottom, lineShift: bottom },
        { isNearly: isNearly(curComponentStyle.bottom, bottom), line: 'xb', dragShift: bottom - curComponentStyle.height, lineShift: bottom },
      ],
      left: [
        { isNearly: isNearly(curComponentStyle.left, left), line: 'yl', dragShift: left, lineShift: left },
        { isNearly: isNearly(curComponentStyle.right, left), line: 'yl', dragShift: left - curComponentStyle.width, lineShift: left },
        { isNearly: isNearly(curComponentStyle.left + curComponentHalfwidth, left + componentHalfwidth), line: 'yc', dragShift: left + componentHalfwidth - curComponentHalfwidth, lineShift: left + componentHalfwidth },
        { isNearly: isNearly(curComponentStyle.left, right), line: 'yr', dragShift: right, lineShift: right },
        { isNearly: isNearly(curComponentStyle.right, right), line: 'yr', dragShift: right - curComponentStyle.width, lineShift: right },
      ]
    }

    const needToShow = []
    const { rotate } = curComponent.value.style
    Object.keys(conditions).forEach(key => {
      conditions[key].forEach(condition => {
        if (!condition.isNearly) return
        const lineEl = lineRefs[condition.line]
        if (!lineEl) return

        editorStore.setShapeSingleStyle({
          key,
          value: rotate != 0 ? translatecurComponentShift(key, condition, curComponentStyle) : condition.dragShift
        })

        lineEl.style[key] = `${condition.lineShift}px`
        needToShow.push(condition.line)
      })
    })

    if (needToShow.length) {
      chooseTheTureLine(needToShow, isDownward, isRightward)
    }
  })
}

function translatecurComponentShift(key, condition, curComponentStyle) {
  const { width, height } = curComponent.value.style
  if (key == 'top') {
    return Math.round(condition.dragShift - (height - curComponentStyle.height) / 2)
  }
  return Math.round(condition.dragShift - (width - curComponentStyle.width) / 2)
}

function chooseTheTureLine(needToShow, isDownward, isRightward) {
  if (isRightward) {
    if (needToShow.includes('yr')) lineStatus.yr = true
    else if (needToShow.includes('yc')) lineStatus.yc = true
    else if (needToShow.includes('yl')) lineStatus.yl = true
  } else {
    if (needToShow.includes('yl')) lineStatus.yl = true
    else if (needToShow.includes('yc')) lineStatus.yc = true
    else if (needToShow.includes('yr')) lineStatus.yr = true
  }

  if (isDownward) {
    if (needToShow.includes('xb')) lineStatus.xb = true
    else if (needToShow.includes('xc')) lineStatus.xc = true
    else if (needToShow.includes('xt')) lineStatus.xt = true
  } else {
    if (needToShow.includes('xt')) lineStatus.xt = true
    else if (needToShow.includes('xc')) lineStatus.xc = true
    else if (needToShow.includes('xb')) lineStatus.xb = true
  }
}

function isNearly(dragValue, targetValue) {
  return Math.abs(dragValue - targetValue) <= diff
}

onMounted(() => {
  eventBus.$on('move', showLine)
  eventBus.$on('unmove', hideLine)
})

onUnmounted(() => {
  eventBus.$off('move', showLine)
  eventBus.$off('unmove', hideLine)
})
</script>

<style lang="scss" scoped>
.mark-line {
  height: 100%;
}

.line {
  background: #59c7f9;
  position: absolute;
  z-index: 1000;
}

.xline {
  width: 100%;
  height: 1px;
}

.yline {
  width: 1px;
  height: 100%;
}
</style>