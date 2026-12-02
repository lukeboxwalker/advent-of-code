<template>
  <div class="page">
    <Title title="Advent of Code" :year="year"/>
    <div class="row justify-center q-gutter-md q-mt-lg fade-in">
      <router-link to="/" class="pill">cd ..</router-link>
      <span v-if="data" class="pill"><StarIcon/> stars = {{ data.stars }}; solved = {{ data.solvedDays }}/{{ data.days.length }};</span>
    </div>
    <div v-if="loaded && !data" class="text-center bad q-mt-xl text-h6">ENOENT: year_{{ year }}</div>
    <div class="q-mt-xl">
      <router-link v-for="(d, i) in data ? data.days : []" :key="d.day" :to="'/' + year + '/' + d.day"
                   class="tile fade-in" :style="{animationDelay: i * 40 + 'ms'}">
        <div class="art"><DayIcon :day="d.day"/></div>
        <div class="grow">
          <div class="name" :class="d.solved ? 'glow' : 'bad'">{{ d.title }}</div>
          <div class="meta muted">def day_{{ d.day }}():</div>
        </div>
        <div class="stars">
          <StarIcon :filled="!!d.part1"/>
          <StarIcon :filled="!!d.part2"/>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import {computed, ref} from "vue";
import {useRoute} from 'vue-router';
import Title from "./Title.vue"
import StarIcon from "./icons/StarIcon.vue"
import DayIcon from "./icons/DayIcon.vue"
import {useDayStore} from "../store/day";

const year = useRoute().params.year
const store = useDayStore()
const loaded = ref(false)
const data = computed(() => store.years.find(y => y.year === year))
store.load().then(() => loaded.value = true)
</script>

<style scoped>
.grow { flex: 1; }
.meta { font-size: .9rem; margin-top: 2px; }
.name { font-size: 1.5rem; }
.stars { display: flex; gap: 4px; font-size: 1.2rem; }
</style>
