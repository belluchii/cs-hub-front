<script setup lang="ts">
import Dropdown from '@/common/Dropdown.vue'
import Switch from '@/common/Switch.vue'
import Pages from '@/components/Pages.vue'
</script>

<template>
  <div class="cont">
    <div class="filters-cont">
      <h3 class="card-text">REGIONS</h3>
      <div class="regions-filters">
        <Switch text="GLOBAL" />
        <Switch text="EU" />
        <Switch text="NA" />
        <Switch text="SA" />
      </div>
    </div>
    <div class="filters-cont">
      <h3 class="card-text">PRIZE THRESHOLD</h3>
      <Dropdown label="$500k+" :options="['All prices', '100k+', '$500k+', '$1m+']" />
    </div>
    <div class="filters-cont">
      <h3 class="card-text">TIMELINE</h3>
      <Pages />
    </div>
  </div>
</template>

<style scoped>
h3.card-text {
  color: rgb(var(--muted));
  font-weight: 400;
  margin-bottom: 10px;
}

.cont {
  margin-top: 50px;
  display: flex;
  gap: 25px;
}
.regions-filters {
  display: flex;
  gap: 3px;
}
</style>
