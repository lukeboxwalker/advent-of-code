<template>
  <svg viewBox="0 0 64 64" class="year-icon" aria-hidden="true">
    <path d="M32 6 L46 26 H38 L50 42 H40 L54 56 H10 L24 42 H14 L26 26 H18 Z" class="tree"/>
    <rect x="28" y="56" width="8" height="5" class="trunk"/>
  </svg>
</template>

<script setup>
defineProps({year: {type: [String, Number], required: true}})
</script>

<style scoped>
.year-icon { width: 100%; height: 100%; }
.tree { fill: #173a24; stroke: #2c6b40; stroke-width: 3; stroke-linejoin: round; }
.trunk { fill: #2c6b40; }
</style>
