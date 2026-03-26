<script setup lang="ts">
import Badge from '@/common/Badge.vue'
</script>

<template>
  <header>
    <div class="gradient"></div>
    <div class="logo-text team-logo">NAVI</div>
    <div class="score-cont">
      <Badge color="--win" text="LIVE" :rec="true" radius="medium" />
      <span class="big-score-text">2 <span class="score-div">:</span> 1</span>
      <span class="title-text button">WATCH NOW</span>
      <span class="map-text card-text">MAP 3: INFERNO (DECIDER)</span>
    </div>
    <div class="team-logo logo-text">FAZE</div>
  </header>
</template>

<style scoped>
header {
  display: flex;
  position: relative;
  width: 100%;
  border-radius: 4px;
  justify-content: space-between;
  align-items: center;
  max-width: 1100px;
  margin: auto;
  height: 500px;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  background-image: url(https://imgs.search.brave.com/u6yg3OgFWVQugejCJwHJ1DMBr3p-9F_D_MVOZELPp5o/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuc3F1YXJlc3Bh/Y2UtY2RuLmNvbS9j/b250ZW50L3YxLzVm/ZTRjYWVhZGFlNjFh/MmYxOTcxOTUxMi9k/YzIyMzdmZC05MjY1/LTQwOWEtYmIyNS03/OTFlNGMzZDFiMjQv/UnVzdGljK1BpYXp6/YSt8K0NTMitJbmZl/cm5vK0ItU2l0ZQ);
  margin-top: 50px;
}
header > * {
  position: relative;
}
.gradient {
  position: absolute;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.95));
}

.team-logo {
  font-size: 48px;
  margin: 40px;
  width: 120px;
  height: 120px;
  border-radius: 4px;
  background: rgb(var(--bg));
  border: 1px solid rgb(var(--border));
  align-items: center;
  justify-content: center;
  display: flex;
  flex-shrink: 0;
  color: rgb(var(--muted));
}

.score-cont {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
}

.score-div {
  color: rgba(var(--muted), 0.5);
}

.button {
  margin-top: 10px;
  padding: 16px 18px;
  background: rgb(var(--bg));
  border-radius: 4px;
  color: rgb(var(--win));
}

.map-text {
  margin-top: 20px;
  font-weight: 400;
  color: rgb(var(--muted));
}
</style>
