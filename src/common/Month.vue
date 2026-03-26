<script setup lang="ts">
defineProps<{
  month: string
  year: string
}>()
</script>
<template>
  <div class="text-cont">
    <h3 class="heading-text">{{ month }}</h3>
    <div class="line"></div>
    <span class="card-text">{{ year }}</span>
  </div>
</template>

<style scoped>
.text-cont {
  margin: 20px 0;
  display: flex;
  align-items: center;
  width: 100%;
  flex-direction: row;
  gap: 15px;
}

span.card-text {
  color: rgb(var(--muted));
}

h3.heading-text {
  font-size: 22px;
}

.line {
  background: rgba(var(--muted), 0.5);
  width: 100%;
  height: 1px;
  border-radius: 8px;
}
</style>
