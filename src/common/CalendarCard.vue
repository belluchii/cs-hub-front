<script setup lang="ts">
import Badge from './Badge.vue'

defineProps<{
  text: string
  color: string
}>()
</script>
<template>
  <div class="event-cont" :style="`--envColor: rgb(var(${color}))`">
    <div class="tags-cont">
      <Badge radius="medium" :rec="false" text="MAJOR" color="--accent" />
      <Badge radius="medium" :rec="false" text="SHANGAI 2025" color="--live" />
    </div>
    <h2 class="title-text">PERFECT WORLD SHANGAI MAJOR</h2>
    <div class="label-cont">
      <div class="labeled-text">
        <p class="card-text">PRIZE POOL</p>
        <h3 class="title-text accent">$1.250.000</h3>
      </div>
      <div class="labeled-text">
        <p class="card-text">START DATE</p>
        <h3 class="title-text">NOV 30</h3>
      </div>
      <div class="labeled-text">
        <p class="card-text">TEAMS</p>
        <h3 class="title-text">24</h3>
      </div>
      <button class="card-text">View Event Hub →</button>
    </div>
  </div>
</template>
<style scoped>
.event-cont {
  background: rgb(var(--surface));
  border: 1px solid rgb(var(--border));
  border-radius: 10px;
  position: relative;
  display: inline-block;
  box-sizing: border-box;
  overflow: hidden;
  padding: 20px 16px;
  padding-left: 22px;
  width: 100%;
}

.event-cont::before {
  content: ' ';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background-color: var(--envColor);
}

.tags-cont {
  display: flex;
  gap: 10px;
}

h2 {
  margin-top: 12px;
  max-width: 200px;
}
.label-cont {
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  align-items: end;
  width: 100%;
  gap: 30px;
}

.labeled-text {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  line-height: 1;
}

h3.title-text {
  font-size: 28px;
}

.accent {
  color: rgb(var(--accent));
}

p.card-text {
  color: rgb(var(--muted));
}

button {
  outline: none;
  border: none;
  display: flex;
  margin-left: auto;
  padding: 16px 18px;
  background: rgb(var(--accent));
  border-radius: 4px;
  color: rgb(var(--surface));
  font-weight: 500;
  line-height: 1;
}
</style>
