<script setup lang="ts">
import Badge from '@/common/Badge.vue'
import Pages from '@/components/Pages.vue'
</script>

<template>
  <nav>
    <h1 class="title-text">
      CS2 HUB<Badge :rec="true" text="LIVE" color="--accent" radius="medium" />
    </h1>
    <Pages />
  </nav>
</template>

<style scoped>
nav {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgb(var(--bg));
  display: flex;
  justify-content: space-between;
  padding: 25px;
  border: 1px solid rgb(var(--border));
}

h1 .badge {
  margin-left: 15px;
  translate: 0px -5px;
}
</style>
