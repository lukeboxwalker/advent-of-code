<template>
    <div class="q-mb-xl">
        <div class="row justify-center">
            <q-separator class="col q-ml-xl q-mr-xl"/>
        </div>
        <div class="row justify-center">
            <a href="https://github.com/lukeboxwalker/advent-of-code" target="_blank" class="text-h5 q-ma-lg">
                <q-avatar>
                    <q-icon :name="fabGithub"/>
                </q-avatar>
                Github
            </a>

            <a href="https://adventofcode.com" target="_blank" class="text-h5 q-ma-lg">
                <q-avatar>
                    <q-icon name="star"/>
                </q-avatar>
                adventofcode.com
            </a>
        </div>

        <div v-for="ref in flatIcon.refList">
          <div class="row justify-center">
            <a class="text-h6" :href="ref.url" :title="ref.title">
              {{ref.creator}}
              <q-icon name="launch"/>
            </a>
          </div>
        </div>

    </div>
</template>

<script>
export default {
    name: "Footer"
}
</script>

<script setup>
import {fabGithub} from '@quasar/extras/fontawesome-v6'
import {useFlatIconStore} from "../store/flaticon";

const flatIcon = useFlatIconStore()

</script>

<style scoped>
a:link {
    text-decoration: none;
}

a:visited {
    text-decoration: none;
}

a:hover {
    text-decoration: none;
}

a:active {
    text-decoration: none;
}

a, a:hover, a:visited, a:active {
    color: inherit;
    text-decoration: none;
}
</style>
