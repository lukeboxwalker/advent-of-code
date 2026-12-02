<template>
  <div class="page">
    <Title :title="data ? data.title : 'await fetch(...)'" :year="year" :day="day"/>
    <div class="row justify-center q-gutter-md q-mt-lg fade-in">
      <router-link :to="'/' + year" class="pill" title="back to the year">cd ..</router-link>
      <a class="pill" :href="aocUrl" target="_blank" rel="noopener">open puzzle <q-icon name="launch"/></a>
      <a class="pill" :href="repoUrl" target="_blank" rel="noopener">git blame <q-icon name="launch"/></a>
    </div>
    <div v-if="error" class="text-center text-h5 bad q-mt-xl">404: day not found</div>
    <template v-if="data">
      <div class="row justify-center q-gutter-xl q-mt-lg fade-in">
        <div v-for="p in parts" :key="p.n" class="part">
          <StarIcon :filled="!!p.value"/>
          <span class="muted">part{{ p.n }} =</span>
          <b :class="p.value ? 'glow' : 'bad'">{{ p.value ?? 'None' }}</b>
        </div>
      </div>
      <div class="q-mt-xl fade-in">
        <CodeRunner v-if="data.code" :source="data.code" :year="year" :day="day"/>
        <div v-else class="text-center muted">No solution code yet.</div>
      </div>
    </template>
  </div>
</template>

<script setup>
import {computed, ref} from "vue";
import {useRoute} from 'vue-router';
import Title from "./Title.vue"
import StarIcon from "./icons/StarIcon.vue"
import CodeRunner from "./CodeRunner.vue"
import {useDayStore} from "../store/day";

const {year, day} = useRoute().params
const data = ref(null)
const error = ref(false)

useDayStore().getDay(year, day).then(d => data.value = d).catch(() => error.value = true)

const parts = computed(() => [{n: 1, value: data.value?.part1}, {n: 2, value: data.value?.part2}])
const aocUrl = `https://adventofcode.com/${year}/day/${Number(day)}`
const repoUrl = `https://github.com/lukeboxwalker/advent-of-code/tree/master/year_${year}/day_${day}`
</script>

<style scoped>
.part { display: flex; align-items: center; gap: 10px; font-size: 1.25rem; }
</style>
