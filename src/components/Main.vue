<script setup lang="ts">
import EventCard from '@/common/EventCard.vue'
import MatchCard from '@/common/MatchCard.vue'
</script>

<template>
  <main>
    <h2 class="heading-text">LIVE <span>MATCHES</span></h2>
    <MatchCard
      team1="Natus Vincere"
      team2="FaZe Clan"
      :score="[2, 1]"
      color="--live"
      badge-text="live"
      :rec="true"
      event="IEM Katowice 2026"
    />
    <MatchCard
      team1="Natus Vincere"
      team2="FaZe Clan"
      :score="[2, 1]"
      color="--live"
      badge-text="live"
      :rec="true"
      event="IEM Katowice 2026"
    />
    <MatchCard
      team1="Natus Vincere"
      team2="FaZe Clan"
      :score="[2, 1]"
      color="--live"
      badge-text="live"
      :rec="true"
      event="IEM Katowice 2026"
    />
    <h2 class="heading-text border-top">MAIN <span>EVENTS</span></h2>
    <div class="event-cont">
      <EventCard color="--win" />
      <EventCard color="--live" />
      <EventCard color="--accent" />
      <EventCard color="--accent" />
    </div>
  </main>
</template>

<style scoped>
main {
  width: 90%;
  max-width: 1100px;
  display: flex;
  flex-direction: column;
  border-top: 1px solid rgb(var(--border));
  gap: 10px 0;
  margin: auto;
  margin-top: 50px;
  padding: 25px 0 50px;
}

h2 > span {
  color: rgb(var(--muted));
}

.border-top {
  border-top: 1px solid rgb(var(--border));
  padding: 25px 0;
  margin-top: 25px;
}

.event-cont {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 12px;
  justify-content: flex-start;
  width: 100%;
  gap: 15px;
  flex-wrap: wrap;
}
</style>
