<script setup lang="ts">
import CalendarCard from '@/common/CalendarCard.vue'
import EventCard from '@/common/EventCard.vue'
import Month from '@/common/Month.vue'
import H1 from '@/common/H1.vue'

import EventFilters from '@/components/EventFilters.vue'
</script>
<template>
  <main>
    <H1 title="Tournaments" span="CALENDAR"></H1>
    <CalendarCard text="" color="--accent" />
    <EventFilters />
    <Month year="2026" month="MARCH" />
    <div class="event-cards-cont">
      <EventCard color="--win" />
      <EventCard color="--live" />
      <EventCard color="--accent" />
      <EventCard color="--accent" />
    </div>
    <Month year="2026" month="APRIL" />
    <div class="event-cards-cont">
      <EventCard color="--win" />
      <EventCard color="--live" />
    </div>
  </main>
</template>
<style scoped>
main {
  width: 90%;
  max-width: 1100px;
  margin: 50px auto;
}

.event-cards-cont {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 12px;
  justify-content: flex-start;
  width: 100%;
  gap: 15px;
  flex-wrap: wrap;
}
</style>
