import {defineStore} from "pinia";
import {ref} from 'vue'
import axios from "axios";

const dataUrl = (path) => import.meta.env.BASE_URL + "data/" + path

export const useDayStore = defineStore('day', () => {
    const years = ref([])
    let loading = null

    function load() {
        if (!loading) {
            loading = axios.get(dataUrl("index.json")).then(res => {
                years.value = res.data.years
            })
        }
        return loading
    }

    async function getDay(year, day) {
        const res = await axios.get(dataUrl(year + "/" + day + ".json"))
        return res.data
    }

    return {years, load, getDay}
})
