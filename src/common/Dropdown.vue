<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  label: string
  options: string[]
}>()

const open = ref(false)
const selected = ref<string | null>(null)

function toggle() {
  open.value = !open.value
}

function selectOption(option: string) {
  selected.value = option
  open.value = false
}
</script>

<template>
  <div class="dropdown">
    <button class="dropdown-toggle card-text" @click="toggle">
      {{ selected || label }}
    </button>
    <ul v-if="open" class="dropdown-menu">
      <li
        v-for="option in options"
        :key="option"
        @click="selectOption(option)"
        :class="{ selected: selected === option } + ' card-text'"
      >
        {{ option }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-toggle {
  text-align: left;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid rgb(var(--border));
  background: rgb(var(--surface2));
  cursor: pointer;
  min-width: 150px;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  background: rgb(var(--surface2));
  border: 1px solid rgb(var(--border));
  border-radius: 8px;
  margin-top: 4px;
  list-style: none;
  padding: 0;
  width: 100%;
  z-index: 20;
}

.dropdown-menu li {
  padding: 8px 12px;
  cursor: pointer;
}

.dropdown-menu li:hover {
  border-radius: 8px;
  background-color: rgb(var(--accent), 0.3);
}

.dropdown-menu li.selected {
  border-radius: 8px;
  background-color: rgb(var(--accent), 0.5);
}
</style>
