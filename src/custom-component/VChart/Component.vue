<template>
  <v-chart ref="chart" class="chart" :option="propValue.option" autoresize />
</template>

<script setup>
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { ScatterChart, BarChart, LineChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, LegendComponent, GridComponent } from 'echarts/components'
import VChart from 'vue-echarts'
import { onMounted, onUnmounted } from 'vue'
import eventBus from '@/utils/eventBus'

use([
  CanvasRenderer,
  ScatterChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  BarChart,
  LineChart,
])

const props = defineProps({
  propValue: {
    type: Object,
    require: true,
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
</script>

<style scoped>
.chart {
  height: 400px;
}
</style>
