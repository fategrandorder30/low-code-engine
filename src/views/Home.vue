<template>
  <div class="home">
    <h1>Visual Drag Demo - Vue3</h1>
    <p>项目初始化成功，开始重构...</p>
  </div>
</template>

<script setup>
</script>

<style lang="scss" scoped>
.home {
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: var(--secondary-bg-color);

  h1 {
    margin-bottom: 20px;
    color: var(--text-color);
  }

  p {
    color: var(--placeholder-text-color);
  }
}
</style>