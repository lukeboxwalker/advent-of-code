import {createRouter, createWebHashHistory} from "vue-router";
import YearOverview from "./components/YearOverview.vue";
import DayOverview from "./components/DayOverview.vue";
import Day from "./components/Day.vue";

const routes = [
    {path: '/', component: YearOverview},
    {path: '/:year(\\d{4})', component: DayOverview},
    {path: '/:year(\\d{4})/:day(\\d{2})', component: Day},
]

export default createRouter({
    history: createWebHashHistory(),
    routes,
    scrollBehavior: () => ({top: 0})
})
