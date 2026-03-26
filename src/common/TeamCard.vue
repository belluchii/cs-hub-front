<script setup lang="ts">
import Badge from './Badge.vue'
</script>

<template>
  <div class="team-row">
    <div class="rank-num heading-text">01</div>
    <div class="team-logo-box logo-text">VIT</div>
    <div>
      <div class="card-title">Team Vitality</div>
      <div class="tags-cont">
        <Badge :rec="false" radius="medium" text="MAJOR CHAMPIONS" color="--accent"></Badge>
        <Badge :rec="false" radius="medium" text="MAJOR CHAMPIONS" color="--accent"></Badge>
      </div>
    </div>
    <div>
      <div class="accent-text">1,240</div>
      <div class="card-text pts">PTS</div>
    </div>
  </div>
</template>

<style scoped>
.team-row {
  display: grid;
  grid-template-columns: 56px 40px 1fr auto;
  gap: 12px;
  align-items: center;
  padding: 14px 16px;
  border-bottom: 1px solid rgb(var(--border));
  cursor: pointer;
  transition: background 0.15s;
  position: relative;
}

.tags-cont {
  margin-top: 5px;
  display: flex;
  gap: 10px;
}

.accent-text {
  font-size: 20px;
}

.logo-text,
.sub-title,
.card-text,
.rank-num {
  color: rgb(var(--muted));
}

.team-logo-box {
  width: 36px;
  height: 36px;
  border-radius: 7px;
  background: rgb(var(--surface2));
  border: 1px solid rgb(var(--border));
  display: flex;
  align-items: center;
  justify-content: center;
}

.pts {
  letter-spacing: normal;
  text-align: right;
}
</style>
