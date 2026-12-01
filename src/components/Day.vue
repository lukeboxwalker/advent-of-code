<template>
  <div class="q-pa-xl">
    <Title :title="data ? data.title : 'Loading...'" :year="year"></Title>
    <div class="text-center q-mt-md">
      <router-link :to="'/' + year" class="glow text-h6">← {{ year }}</router-link>
      <a class="glow text-h6 q-ml-xl" :href="aocUrl" target="_blank">adventofcode.com <q-icon name="launch"/></a>
      <a class="glow text-h6 q-ml-xl" :href="repoUrl" target="_blank">source <q-icon name="launch"/></a>
    </div>
    <div v-if="error" class="text-center text-h5 bad q-mt-xl">No data for this day ❌</div>
    <template v-if="data">
      <div class="row justify-center q-mt-lg text-h6">
        <span class="q-mx-md">Part 1: <b :class="data.part1 ? 'glow' : 'bad'">{{ data.part1 ?? 'unsolved' }}</b></span>
        <span class="q-mx-md">Part 2: <b :class="data.part2 ? 'glow' : 'bad'">{{ data.part2 ?? 'unsolved' }}</b></span>
      </div>
      <q-tabs v-model="tab" class="q-mt-lg text-green" indicator-color="green" align="center">
        <q-tab name="puzzle" label="Puzzle"/>
        <q-tab name="code" label="Solution" :disable="!data.code"/>
      </q-tabs>
      <q-separator/>
      <q-tab-panels v-model="tab" animated class="bg-transparent">
        <q-tab-panel name="puzzle">
          <div class="aoc-text" v-html="html"></div>
        </q-tab-panel>
        <q-tab-panel name="code">
          <CodeRunner :source="data.code" :year="year" :day="day"/>
        </q-tab-panel>
      </q-tab-panels>
    </template>
  </div>
</template>

<script setup>
import {computed, ref} from "vue";
import {useRoute} from 'vue-router';
import {renderPuzzle} from '../markdown';
import Title from "./Title.vue"
import CodeRunner from "./CodeRunner.vue"
import {useDayStore} from "../store/day";

const {year, day} = useRoute().params
const data = ref(null)
const error = ref(false)
const tab = ref("puzzle")

useDayStore().getDay(year, day).then(d => data.value = d).catch(() => error.value = true)

// README is markdown (older years) or raw HTML (newer years); see markdown.js.
const html = computed(() => renderPuzzle(data.value.readme))
const aocUrl = `https://adventofcode.com/${year}/day/${Number(day)}`
const repoUrl = `https://github.com/lukeboxwalker/advent-of-code/tree/master/year_${year}/day_${day}`
</script>

<style scoped>
.glow { color: green; text-shadow: 0 0 15px green; text-decoration: none; }
.bad { color: red; text-shadow: 0 0 15px red; }
</style>
