<script setup lang="ts"></script>

<template>
  <ul class="card-text">
    <li class="active">MATCHES</li>
    <li>EVENTS</li>
    <li>TEAMS</li>
  </ul>
</template>

<style scoped>
ul {
  display: flex;
  gap: 4px;
  background: rgb(var(--surface));
  border: 1px solid rgb(var(--border));
  padding: 4px;
  border-radius: 8px;
  width: fit-content;
  flex-wrap: wrap;
  justify-content: center;
  list-style: none;
}
li {
  color: rgb(var(--muted));
  padding: 8px 18px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
}

.active {
  background: rgb(var(--accent), 0.1);
  color: rgb(var(--accent));
}
</style>
