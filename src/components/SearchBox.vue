<template>
  <section class="search">
    <label class="box">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"
           stroke-linecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5"/>
        <path d="M16 16l4.5 4.5"/>
      </svg>
      <input v-model="query" type="search" placeholder="grep -ri &quot;…&quot; years titles solutions"
             autocomplete="off" spellcheck="false" @focus="store.loadSearch()"/>
    </label>

    <div v-if="active" class="filters">
      <button v-for="c in CATEGORIES" :key="c.key" type="button" class="chip"
              :class="{on: enabled.has(c.key)}" @click="toggle(c.key)">{{ c.label }}</button>
      <span class="muted count"># {{ results.length }} {{ results.length === 1 ? 'match' : 'matches' }}</span>
    </div>

    <div v-if="active" class="results">
      <router-link v-for="r in results" :key="r.year + r.day" :to="'/' + r.year + '/' + r.day" class="tile hit">
        <div class="art"><DayIcon :day="r.day"/></div>
        <div class="grow">
          <div class="name glow" v-html="mark(r.title)"></div>
          <div class="meta muted"><span v-html="mark(r.year)"></span> · Day {{ Number(r.day) }}</div>
          <div v-if="r.snippet" class="snippet">
            <span class="ln">{{ r.snippet.line }}</span><code v-html="mark(r.snippet.text)"></code>
          </div>
        </div>
        <div class="tags">
          <span v-for="m in r.matches" :key="m" class="tag">{{ m }}</span>
        </div>
      </router-link>
      <div v-if="!results.length" class="text-center muted q-mt-lg">
        {{ loading ? 'await fetch(...)' : 'grep: no matches (exit 1)' }}
      </div>
    </div>
  </section>
</template>

<script setup>
import {computed, ref, watch} from "vue";
import DayIcon from "./icons/DayIcon.vue"
import {useDayStore} from "../store/day";
import {CATEGORIES, highlight, search} from "../search";

const emit = defineEmits(['active'])
const store = useDayStore()
const query = ref("")
const enabled = ref(new Set(CATEGORIES.map(c => c.key)))
const loading = ref(false)

const active = computed(() => query.value.trim().length > 0)
const found = computed(() => search(store.searchDocs, query.value, enabled.value))
const results = computed(() => found.value.results)
const mark = (text) => highlight(String(text), found.value.terms)

function toggle(key) {
  const next = new Set(enabled.value)
  if (next.has(key)) next.delete(key); else next.add(key)
  enabled.value = next
}

watch(active, (v) => {
  emit('active', v)
  if (v) {
    loading.value = true
    store.loadSearch().finally(() => loading.value = false)
  }
})
</script>

<style scoped>
.search { margin-top: 32px; }
.box {
  display: flex; align-items: center; gap: 12px; padding: 0 18px;
  background: var(--card); border: 1px solid var(--line); border-radius: 14px; color: var(--muted);
  transition: border-color .15s, box-shadow .15s;
}
.box:focus-within { border-color: var(--green-dim); color: var(--green); }
input {
  flex: 1; padding: 15px 0; background: transparent; border: none; outline: none;
  color: var(--text); font: inherit; font-size: 1.1rem;
}
input::placeholder { color: var(--muted); }
.filters { display: flex; align-items: center; gap: 8px; margin: 14px 2px; flex-wrap: wrap; }
.chip {
  padding: 4px 14px; border-radius: 999px; border: 1px solid var(--line); background: transparent;
  color: var(--muted); font: inherit; cursor: pointer; transition: all .15s;
}
.chip.on { color: var(--green); border-color: var(--green-dim); background: rgba(31, 160, 74, .1); }
.count { margin-left: auto; }
.hit { cursor: pointer; }
.grow { flex: 1; min-width: 0; }
.name { font-size: 1.35rem; }
.meta { font-size: .95rem; margin-top: 2px; }
.snippet {
  display: flex; gap: 10px; margin-top: 8px; padding: 4px 10px; border-radius: 8px;
  background: #17181b; border: 1px solid var(--line); font-size: .85rem; overflow: hidden;
}
.snippet code { white-space: pre; overflow: hidden; text-overflow: ellipsis; color: var(--text); }
.ln { color: var(--muted); user-select: none; }
.tags { display: flex; flex-direction: column; gap: 4px; align-items: flex-end; }
.tag { font-size: .75rem; text-transform: uppercase; letter-spacing: .06em; color: var(--green-dim); }
:deep(mark) { background: rgba(227, 192, 74, .22); color: #e3c04a; border-radius: 3px; padding: 0 1px; }
</style>
