<template>
  <div
    class="group-component-box"
    :style="{
      left: left + 'px',
      top: top + 'px',
      width: width + 'px',
      height: height + 'px',
    }"
  ></div>
</template>

<script setup>
defineProps({
  width: {
    type: Number,
    default: 0
  },
  height: {
    type: Number,
    default: 0
  },
  left: {
    type: Number,
    default: 0
  },
  top: {
    type: Number,
    default: 0
  }
})
</script>

<style lang="scss" scoped>
.group-component-box {
  border: 1px solid #70c0ff;
  position: absolute;
}
</style>