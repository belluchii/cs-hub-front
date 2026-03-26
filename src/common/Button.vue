<script setup lang="ts">
defineProps({
  text: String,
})
</script>

<template>
  <button class="card-text">{{ text }}</button>
</template>

<style scoped>
button {
  color: rgb(var(--muted));
  padding: 6px 14px;
  border-radius: 6px;
  cursor: pointer;
  background: none;
  border: 1px solid rgb(var(--border));
}
</style>
