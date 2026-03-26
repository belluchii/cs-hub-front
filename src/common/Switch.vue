<script setup lang="ts">
import { ref } from 'vue'

defineProps({
  text: String,
})

const isActive = ref(false)
</script>

<template>
  <label :class="'card-text' + (isActive ? ' active' : '')">
    <input type="checkbox" v-model="isActive" />
    <span>{{ text }}</span>
  </label>
</template>

<style scoped>
label {
  display: inline-block;
  position: relative;
  border: 1px solid rgb(var(--border));
  background: rgb(var(--surface));
  padding: 6px 14px;
  border-radius: 20px;
  cursor: pointer;
}

label > span {
  color: rgb(var(--muted));
}

.active {
  border: 1px solid rgb(var(--accent));
  background: rgb(var(--accent), 0.05);
}

.active > span {
  color: rgb(var(--accent));
}

input {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  z-index: 10;
  cursor: pointer;
  opacity: 0;
  border: none;
}
</style>
