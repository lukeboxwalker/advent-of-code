<template>
  <div class="q-pa-xl">
    <Title title="Advent of Code" :year="year"></Title>
    <div class="text-center q-mt-md">
      <router-link to="/" class="glow text-h6">← all years</router-link>
      <span v-if="data" class="q-ml-xl glow text-h6">{{ data.stars }} ★ · {{ data.solvedDays }} days solved</span>
    </div>
    <div v-if="data && data.prolog" class="aoc-text q-mx-xl q-mt-lg" v-html="prolog"></div>
    <q-card v-for="solution in data ? data.days : []" :key="solution.day"
            @click="router.push('/' + year + '/' + solution.day)"
            class="q-ma-xl q-hoverable cursor-pointer">
      <q-card-section class="row">
        <div class="col-1">
          <q-img class="day" :src="dayImg(solution.day)"/>
        </div>
        <div class="col-10 flex flex-center">
          <div :class="solution.solved ? 'ok' : 'bad'" class="text-h4 text-center">
            {{ solution.title }}
          </div>
        </div>
        <div class="col-1">
          <q-img v-if="solution.part1" class="star" :src="star">
            <q-tooltip>Part 1 solved</q-tooltip>
          </q-img>
          <q-img v-if="solution.part2" class="star" :src="star">
            <q-tooltip>Part 2 solved</q-tooltip>
          </q-img>
        </div>
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup>
import {computed} from "vue";
import {useRoute} from 'vue-router';
import {renderInline} from "../markdown";
import Title from "./Title.vue"
import router from "../router";
import {useFlatIconStore} from "../store/flaticon";
import {useDayStore} from "../store/day";

const year = useRoute().params.year
const store = useDayStore()
const data = computed(() => store.years.find(y => y.year === year))
const prolog = computed(() => renderInline(data.value?.prolog ?? ""))
store.load()

const base = import.meta.env.BASE_URL
const star = base + "star/star.png"
const dayImg = (day) => base + "days/day" + Number(day) + ".png"

useFlatIconStore().set([
  {
    creator: "Time and date icons created by rizal2109 - Flaticon",
    url: "https://www.flaticon.com/free-icons/time-and-date",
    title: "time and date icons"
  },
  {
    creator: "Star icons created by Freepik - Flaticon",
    url: "https://www.flaticon.com/free-icons/star",
    title: "star icons"
  }
])
</script>

<style scoped>
.day { width: 100px; height: 100px; }
.star { width: 25px; height: 25px; background: transparent; margin: 5px; }
.ok { color: green; text-shadow: 0 0 15px green; }
.bad { color: red; text-shadow: 0 0 15px red; }
.glow { color: green; text-shadow: 0 0 15px green; text-decoration: none; }
</style>
