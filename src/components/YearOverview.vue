<template>
  <div class="page">
    <Title title="Advent of Code"/>
    <div class="text-center q-mt-lg fade-in" v-if="years.length">
      <span class="pill"><StarIcon/> stars = {{ totalStars }}; years = {{ years.length }};</span>
    </div>
    <SearchBox @active="searching = $event"/>
    <div class="q-mt-xl" v-show="!searching">
      <div v-for="(item, i) in years" :key="item.year" class="tile fade-in"
           :style="{animationDelay: i * 60 + 'ms'}" @click="router.push('/' + item.year)">
        <div class="art"><YearIcon :year="item.year"/></div>
        <div class="year-text grow">
          <span class="dim">{year: </span><span class="glow">{{ item.year }}</span><span class="dim">}</span>
          <div class="meta muted">0x{{ Number(item.year).toString(16).toUpperCase() }}</div>
        </div>
        <div class="stats">
          <span class="stars"><StarIcon/> {{ item.stars }}</span>
          <span class="muted">{{ item.solvedDays }}/{{ item.days.length }} solved</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {computed, ref} from "vue";
import Title from "./Title.vue"
import SearchBox from "./SearchBox.vue"
import StarIcon from "./icons/StarIcon.vue"
import YearIcon from "./icons/YearIcon.vue"
import router from "../router";
import {useDayStore} from "../store/day";

const searching = ref(false)
const store = useDayStore()
store.load()
const years = computed(() => store.years)
const totalStars = computed(() => years.value.reduce((a, y) => a + y.stars, 0))
</script>

<style scoped>
.year-text { font-size: 1.9rem; }
.grow { flex: 1; }
.meta { font-size: .9rem; margin-top: 2px; }
.stats { display: flex; flex-direction: column; align-items: flex-end; gap: 2px; }
.stars { display: inline-flex; align-items: center; gap: 6px; font-size: 1.3rem; color: #e3c04a; }
</style>
