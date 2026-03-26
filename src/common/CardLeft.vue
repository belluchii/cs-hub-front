<script setup lang="ts">
defineProps<{
  text: string
  color: string
}>()
</script>

<template>
  <div :style="`--envColor: rgb(var(${color}))`">
    <span class="card-text">{{ text }}</span>
  </div>
</template>

<style scoped>
div {
  background: rgb(var(--surface));
  border: 1px solid rgb(var(--border));
  border-radius: 10px;
  padding: 12px 16px;
  position: relative;
  overflow: hidden;
  padding-left: 22px;
  max-width: 300px;
}

div::before {
  content: ' ';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background-color: var(--envColor);
}

span {
  color: var(--envColor);
}
</style>
