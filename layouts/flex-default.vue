<template>
  <div class="slidev-layout default">
    <div class="flex-header" v-if="$slidev.nav.currentPage > 2">
      <div class="header-title">{{ title }}</div>
      <div class="header-line"></div>
    </div>

    <div class="my-auto">
      <slot />
    </div>

    <div class="flex-logo">flex</div>
  </div>
</template>

<script setup>
import { defineProps } from 'vue'

const props = defineProps({
  title: {
    type: String,
    default: ''
  }
})
</script>

<style scoped>
.slidev-layout {
  padding: 4rem;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.flex-header {
  position: absolute;
  top: 40px;
  left: 40px;
  right: 40px;
}

.header-title {
  font-size: 1.5rem;
  font-weight: bold;
  opacity: 0.6;
  margin-bottom: 0.5rem;
}

.header-line {
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.flex-logo {
  position: absolute;
  bottom: 40px;
  right: 60px;
  font-size: 1.5rem;
  font-weight: 700;
  opacity: 0.8;
}

.flex-logo::before {
  content: '●● ';
  margin-right: 0.5rem;
}
</style>