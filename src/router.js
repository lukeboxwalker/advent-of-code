import {createRouter, createWebHashHistory} from "vue-router";
import YearOverview from "./components/YearOverview.vue";
import DayOverview from "./components/DayOverview.vue";
import Day from "./components/Day.vue";
import {useFlatIconStore} from "./store/flaticon";

const routes = [
    {path: '/', component: YearOverview},
    {path: '/:year(\\d{4})', component: DayOverview},
    {path: '/:year(\\d{4})/:day(\\d{2})', component: Day},
]

const router = createRouter({
    history: createWebHashHistory(),
    routes,
    scrollBehavior: () => ({top: 0})
})

router.beforeEach(() => {
    useFlatIconStore().set(null)
})

export default router
