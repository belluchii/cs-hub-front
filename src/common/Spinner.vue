<script setup lang="ts">
defineProps<{
  text: string
}>()
</script>

<template>
  <div class="cont">
    <div class="spinner"></div>
    <p class="card-text">{{ text }}</p>
  </div>
</template>

<style scoped>
.cont {
  display: flex;
  align-items: center;
}

.spinner {
  width: 24px;
  height: 24px;
  border: 2px solid rgb(var(--border));
  border-top-color: rgb(var(--accent));
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
p {
  margin-left: 10px;
  color: rgb(var(--muted));
}

@keyframes spin {
  100% {
    transform: rotate(360deg);
  }
}
</style>
