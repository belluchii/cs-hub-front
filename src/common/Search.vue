<script setup lang="ts">
defineProps({
  placeholder: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <input type="text" :placeholder="placeholder" />
</template>

<style scoped>
input {
  background: rgb(var(--surface));
  border: 1px solid rgb(var(--border));
  border-radius: 8px;
  padding: 10px 14px;
  color: var(--text);
  width: 260px;
  outline: none;
}

input:focus {
  border-color: rgba(var(--accent), 0.4);
}
</style>
