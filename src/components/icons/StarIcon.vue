<template>
  <svg viewBox="0 0 24 24" class="star-icon" :class="{off: !filled}" aria-hidden="true">
    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"
          stroke-linejoin="round"/>
  </svg>
</template>

<script setup>
defineProps({filled: {type: Boolean, default: true}})
</script>

<style scoped>
.star-icon { width: 1.2em; height: 1.2em; fill: #e3c04a; stroke: #e3c04a; stroke-width: 1.2; filter: drop-shadow(0 0 4px #e3c04a99); }
.star-icon.off { fill: none; stroke: #4a4f57; filter: none; }
</style>
