<script setup lang="ts">
import Badge from './Badge.vue'

defineProps<{
  team1: string
  team2: string
  score: number[]
  event: string
  color: string
  badgeText: string
  rec: boolean
}>()
</script>

<template>
  <div class="match-card" :style="`--envColor: rgb(var(${color}))`">
    <div class="team">
      <p class="team-logo logo-text">NVI</p>
      <div class="team-info">
        <p class="team-name card-title">{{ team1 }}</p>
        <div class="team-rank card-text">#1</div>
      </div>
    </div>
    <div class="match-center">
      <Badge radius="" :rec="rec" :color="color" :text="badgeText" />
      <div class="match-score score-text">
        {{ score[0] }}
        <span> : </span>
        {{ score[1] }}
      </div>
      <div class="match-event card-text">{{ event }}</div>
    </div>
    <div class="team right">
      <p class="team-logo logo-text">FZE</p>
      <div class="team-info">
        <p class="team-name card-title">{{ team2 }}</p>
        <div class="team-rank card-text">#3</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.match-card {
  background: rgb(var(--surface));
  border: 1px solid rgb(var(--border));
  border-radius: 10px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  padding: 14px 0px;
  align-items: center;
  gap: 16px;
  position: relative;
  overflow: hidden;
  width: 100%;
}

.match-card::before {
  content: ' ';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background-color: var(--envColor);
}

.team {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: auto 18px;
}

.right {
  flex-direction: row-reverse;
  text-align: right;
}

.team-logo {
  width: 36px;
  height: 36px;
  border-radius: 7px;
  background: rgb(var(--surface2));
  border: 1px solid rgb(var(--border));
  align-items: center;
  justify-content: center;
  display: flex;
  flex-shrink: 0;
  color: rgb(var(--muted));
}

.team-name {
  color: rgb(var(--text));
}

.team-rank {
  color: rgb(var(--muted));
  letter-spacing: 0;
}

.match-center {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  min-width: 110px;
}
.match-event {
  color: rgb(var(--muted));
  letter-spacing: 0.5px;
}

@media (max-width: 500px) {
  .team-info {
    display: none;
  }
}
</style>
