<script setup lang="ts">
import Badge from './Badge.vue'

defineProps<{
  color: string
}>()
</script>

<template>
  <div class="event-card" :style="`--envColor: rgb(var(${color}))`">
    <div class="event-header">
      <div>
        <div class="card-title">FEB 4 - FEB 16</div>
        <div class="card-text">China Shangai</div>
      </div>
      <Badge radius="" :rec="false" text="S-TIER" :color="color" />
    </div>
    <div class="event-name card-title">IEM Katowice 2025</div>
    <div class="event-bottom">
      <div>
        <div class="card-text price-label">PRIZE POOL</div>
        <div class="prize-pool accent-text">$1,000,000</div>
      </div>
      <button class="card-text">VIEW HUB</button>
    </div>
  </div>
</template>

<style scoped>
.event-card {
  position: relative;
  background: rgb(var(--surface));
  border: 1px solid rgb(var(--border));
  border-radius: 12px;
  padding: 15px 18px;
  overflow: hidden;
}

.event-card:before {
  content: ' ';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  border-radius: 12px;
  width: 3px;
  background-color: var(--envColor);
}

.event-header {
  display: flex;
  align-items: start;
  justify-content: space-between;
}

.event-bottom {
  display: flex;
  align-items: end;
  justify-content: space-between;
}

.event-name {
  margin-top: 25px;
}

.price-label {
  margin-top: 25px;
}

.prize-pool {
  color: var(--envColor);
}

.event-meta > div {
  color: rgb(var(--muted));
}
.card-text {
  letter-spacing: 1px;
  font-size: 10px;
  color: rgb(var(--muted));
}

button.card-text {
  outline: none;
  border: none;
  margin-top: 10px;
  padding: 6px 24px;
  background: var(--envColor);
  border-radius: 4px;
  color: rgb(var(--surface));
  font-weight: 500;
}
</style>
