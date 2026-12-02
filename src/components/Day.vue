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
          <b v-if="!p.image" :class="p.value ? 'glow' : 'bad'">{{ p.value ?? 'None' }}</b>
          <span v-else class="muted">&lt;image&gt;</span>
        </div>
      </div>
      <div v-for="p in parts.filter(p => p.image)" :key="'img' + p.n" class="answer-image fade-in">
        <img :src="p.image" :alt="'Answer of part ' + p.n"/>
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
import {asImage} from "../answer"
import {useDayStore} from "../store/day";

const {year, day} = useRoute().params
const data = ref(null)
const error = ref(false)

useDayStore().getDay(year, day).then(d => data.value = d).catch(() => error.value = true)

const parts = computed(() => [data.value?.part1, data.value?.part2].map((value, i) => ({
  n: i + 1, value, image: asImage(value)
})))
const aocUrl = `https://adventofcode.com/${year}/day/${Number(day)}`
const repoUrl = `https://github.com/lukeboxwalker/advent-of-code/tree/master/year_${year}/day_${day}`
</script>

<style scoped>
.part { display: flex; align-items: center; gap: 10px; font-size: 1.25rem; }
.answer-image {
  margin: 24px auto 0; padding: 18px; width: fit-content; max-width: 100%;
  background: #f1f1ee; border-radius: 12px; border: 1px solid var(--line); overflow-x: auto;
}
.answer-image img { display: block; max-width: 100%; height: auto; image-rendering: pixelated; }
</style>
