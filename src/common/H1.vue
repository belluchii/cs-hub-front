<script setup lang="ts">
defineProps<{
  title: string
  span: string
}>()
</script>

<template>
  <h1 class="title-text">
    {{ title }} <span>{{ span }}</span>
  </h1>
</template>

<style scoped>
h1 > span {
  color: rgb(var(--accent));
}
</style>
