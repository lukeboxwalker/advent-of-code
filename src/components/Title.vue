<template>
  <header class="text-center fade-in">
    <div class="kicker dim">{{ kicker }}</div>
    <h1 class="glow title">{{ title }}</h1>
    <div class="sub">
      <span class="dim">0x{{ year }}{:/^</span>
      <span class="glow"> my solutions </span>
      <span class="dim">$/}</span>
    </div>
  </header>
</template>

<script setup>
import {computed} from "vue"

const props = defineProps({
  title: {type: String, required: true},
  year: {type: String, default: "0000"},
  day: {type: String, default: ""}
})

const kicker = computed(() => {
  if (props.day) return `#!/usr/bin/env python3  # year_${props.year}/day_${props.day}/puzzle.py`
  if (props.year !== "0000") return `$ cd year_${props.year} && ls`
  return `#include <santa.h>`
})
</script>

<style scoped>
.title { font-size: clamp(2rem, 6vw, 3.5rem); font-weight: 700; margin: 0; line-height: 1.15; }
.kicker { font-size: .9rem; margin-bottom: 10px; letter-spacing: .02em; }
.sub { font-size: 1.1rem; margin-top: 10px; }
</style>
