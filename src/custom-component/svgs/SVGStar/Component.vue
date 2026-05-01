<template>
  <div class="svg-star-container">
    <svg version="1.1" baseProfile="full" xmlns="http://www.w3.org/2000/svg">
      <polygon
        ref="star"
        :points="points"
        :stroke="element.style.borderColor"
        :fill="element.style.backgroundColor"
        stroke-width="1"
      />
    </svg>
    <v-text :prop-value="element.propValue" :element="element" />
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import eventBus from '@/utils/eventBus'

const props = defineProps({
  propValue: {
    type: String,
    required: true,
    default: '',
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

const points = ref('')

function draw() {
  const { width, height } = props.element.style
  drawPolygon(width, height)
}

function drawPolygon(width, height) {
  const pointList = [
    [0.5, 0],
    [0.625, 0.375],
    [1, 0.375],
    [0.75, 0.625],
    [0.875, 1],
    [0.5, 0.75],
    [0.125, 1],
    [0.25, 0.625],
    [0, 0.375],
    [0.375, 0.375],
  ]

  const coordinatePoints = pointList.map(point => `${width * point[0]} ${height * point[1]}`)
  points.value = coordinatePoints.toString()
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
  draw()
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

watch(() => props.element.style.width, draw)
watch(() => props.element.style.height, draw)
</script>

<style lang="scss" scoped>
.svg-star-container {
  width: 100%;
  height: 100%;

  svg {
    width: 100%;
    height: 100%;
  }

  .v-text {
    position: absolute;
    top: 58%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 50%;
    height: 40%;
  }
}
</style>
