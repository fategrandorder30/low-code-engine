<template>
  <div class="group">
    <div>
      <component
        :is="item.component"
        v-for="item in propValue"
        :id="'component' + item.id"
        :key="item.id"
        class="component"
        :style="item.groupStyle"
        :prop-value="item.propValue"
        :element="item"
        :request="item.request"
      />
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import eventBus from '@/utils/eventBus'

const props = defineProps({
  propValue: {
    type: Array,
    default: () => [],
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

<style lang="scss" scoped>
.group {
  & > div {
    position: relative;
    width: 100%;
    height: 100%;

    .component {
      position: absolute;
    }
  }
}
</style>
