<script setup lang="ts">
defineProps<{
  text: string
  color: string
  radius: string
  rec: boolean
}>()
</script>

<template>
  <div
    :class="'badge  ' + radius"
    :style="{
      color: `rgb(var(${color}))`,
      backgroundColor: `rgba(var(${color}), .1)`,
    }"
  >
    <div
      :style="{
        backgroundColor: `rgb(var(${color}))`,
      }"
      :class="'rec-' + rec"
    ></div>
    <span
      class="card-text"
      :style="{
        color: `rgb(var(${color}))`,
      }"
    >
      {{ text }}
    </span>
  </div>
</template>

<style scoped>
.badge {
  padding: 3px 10px;
  border-radius: 20px;
  border: 1px solid;
  width: fit-content;
  display: inline-flex;
}

.medium {
  border-radius: 4px;
}

.rec-false {
  display: none;
}

.rec-true {
  height: 7px;
  display: inline-block;
  margin: auto;
  margin-right: 5px;
  width: 7px;
  border-radius: 50%;

  animation: rec linear 1.5s infinite;
}

@keyframes rec {
  0% {
    opacity: 0.3;
  }
  50% {
    opacity: 0.7;
  }
  100% {
    opacity: 0.3;
  }
}
</style>
