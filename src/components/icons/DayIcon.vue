<template>
  <svg viewBox="0 0 64 64" class="day-icon" aria-hidden="true">
    <rect x="6" y="10" width="52" height="48" rx="8" class="body"/>
    <rect x="6" y="10" width="52" height="14" rx="8" class="head"/>
    <rect x="6" y="18" width="52" height="6" class="head"/>
    <line x1="20" y1="4" x2="20" y2="14" class="ring"/>
    <line x1="44" y1="4" x2="44" y2="14" class="ring"/>
    <text x="32" y="48" text-anchor="middle" class="num">{{ Number(day) }}</text>
  </svg>
</template>

<script setup>
defineProps({day: {type: [String, Number], required: true}})
</script>

<style scoped>
.day-icon { width: 100%; height: 100%; }
.body { fill: #1c1d21; stroke: #235030; stroke-width: 2; }
.head { fill: #235030; }
.ring { stroke: #1fa04a; stroke-width: 4; stroke-linecap: round; }
.num { fill: #1fa04a; font: 700 24px "Source Code Pro", monospace; }
</style>
