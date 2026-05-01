<template>
  <div style="overflow: hidden">
    <canvas ref="canvas"></canvas>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import eventBus from '@/utils/eventBus'

const props = defineProps({
  propValue: {
    type: Object,
    required: true,
    default: () => {},
  },
  element: {
    type: Object,
    default: () => {},
  },
  linkage: {
    type: Object,
    default: () => {},
  },
})

const canvas = ref(null)
let img = null
let ctx = null
const isFirst = ref(true)

function drawImage() {
  const { width, height } = props.element.style
  if (!canvas.value) return
  canvas.value.width = width
  canvas.value.height = height
  if (isFirst.value) {
    isFirst.value = false
    img = document.createElement('img')
    img.src = props.propValue.url
    img.onload = () => {
      ctx = canvas.value.getContext('2d')
      ctx.drawImage(img, 0, 0, width, height)
      mirrorFlip()
    }
  } else {
    mirrorFlip()
  }
}

function mirrorFlip() {
  if (!ctx) return
  const { vertical, horizontal } = props.propValue.flip
  const { width, height } = props.element.style
  const hvalue = horizontal ? -1 : 1
  const vValue = vertical ? -1 : 1

  ctx.clearRect(0, 0, width, height)
  ctx.translate(width / 2 - (width * hvalue) / 2, height / 2 - (height * vValue) / 2)
  ctx.scale(hvalue, vValue)
  ctx.drawImage(img, 0, 0, width, height)
  ctx.setTransform(1, 0, 0, 1, 0, 0)
}

function changeStyle(data = []) {
  data.forEach(item => {
    item.style.forEach(e => {
      if (e.key) {
        props.element.style[e.key] = e.value
      }
    })
  })
}

function onClick(componentId) {
  const data = props.linkage.data.filter(item => item.id === componentId && item.event === 'v-click')
  changeStyle(data)
}

function onHover(componentId) {
  const data = props.linkage.data.filter(item => item.id === componentId && item.event === 'v-hover')
  changeStyle(data)
}

onMounted(() => {
  drawImage()
  if (props.linkage?.data?.length) {
    eventBus.$on('v-click', onClick)
    eventBus.$on('v-hover', onHover)
    const el = document.querySelector(`#component${props.element.id}`)
    if (el) {
      el.style.transition = `all ${props.linkage.duration}s`
    }
  }
})

onUnmounted(() => {
  if (props.linkage?.data?.length) {
    eventBus.$off('v-click', onClick)
    eventBus.$off('v-hover', onHover)
  }
})

watch(() => props.element.style.width, drawImage)
watch(() => props.element.style.height, drawImage)
watch(() => props.propValue.flip.vertical, mirrorFlip)
watch(() => props.propValue.flip.horizontal, mirrorFlip)
</script>
