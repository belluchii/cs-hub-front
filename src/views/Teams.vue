<script setup lang="ts">
import H1 from '@/common/H1.vue'
import TeamCard from '@/common/TeamCard.vue'
import TeamDetails from '@/components/TeamDetails.vue'
</script>
<template>
  <H1 title="WORLD" span="RANKINGS"></H1>
  <main>
    <div class="leaderboard">
      <div class="table-header">
        <div class="card-text">RANK</div>
        <div class="card-text"></div>
        <div class="card-text">TEAM / INTEL</div>
        <div class="card-text">POINTS</div>
      </div>
      <TeamCard />
      <TeamCard />
      <TeamCard />
      <TeamCard />
      <TeamCard />
      <TeamCard />
      <TeamCard />
      <TeamCard />
      <TeamCard />
      <TeamCard />
    </div>
    <TeamDetails />
  </main>
</template>
<style scoped>
h1 {
  margin: auto;
  width: 90%;
  max-width: 1200px;
  margin-top: 50px;
}
main {
  width: 90%;
  max-width: 1200px;
  display: flex;
  margin: auto;
  margin-top: 25px;
  gap: 25px;
}

.table-header {
  display: grid;
  grid-template-columns: 56px 40px 1fr auto;
  gap: 12px;
  align-items: center;
  padding: 0 12px 10px;
  border-bottom: 1px solid rgb(var(--border));
}

.card-text {
  color: rgb(var(--muted));
}

.leaderboard {
  width: 50%;
}
</style>
