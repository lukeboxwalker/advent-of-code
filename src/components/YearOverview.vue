<template>
  <div class="q-pa-xl">
    <Title title="Advent of Code"></Title>
    <div class="text-center text-h6 q-mt-md glow" v-if="years.length">
      {{ totalStars }} ★ collected in {{ years.length }} years
    </div>
    <q-card v-for="item in years" :key="item.year" @click="router.push('/' + item.year)"
            class="q-ma-xl q-hoverable cursor-pointer">
      <q-card-section class="row">
        <div class="col-1">
          <q-img class="icon" :src="icon(item.year)"/>
        </div>
        <div class="col-8 flex flex-center">
          <div class="year-text text-h4 text-center">
            {:year <span class="glow"> {{ item.year }}</span>}
          </div>
        </div>
        <div class="col-3 flex flex-center text-h6">
          <span class="glow">{{ item.stars }} ★</span>
          <span class="q-ml-md year-text">{{ item.solvedDays }} days solved</span>
        </div>
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup>
import {computed} from "vue";
import Title from "./Title.vue"
import router from "../router";
import {useFlatIconStore} from "../store/flaticon";
import {useDayStore} from "../store/day";

const store = useDayStore()
store.load()
const years = computed(() => store.years)
const totalStars = computed(() => years.value.reduce((a, y) => a + y.stars, 0))

const icons = ["christmas-candle.png", "presents.png", "christmas-bell.png", "christmas-wreath.png"]
const icon = (year) => import.meta.env.BASE_URL + icons[Number(year) % icons.length]

useFlatIconStore().set([{
  creator: "Icons created by Freepik - Flaticon",
  url: "https://www.flaticon.com/free-icons/test",
  title: "test icons"
}])
</script>

<style scoped>
.year-text { color: #235030; }
.glow { color: green; text-shadow: 0 0 15px green; }
.icon { width: 100px; height: 100px; }
</style>
