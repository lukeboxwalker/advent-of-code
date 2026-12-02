<template>
  <div class="runner">
    <div class="toolbar row items-center q-gutter-sm q-mb-sm">
      <q-btn color="green-5" text-color="black" icon="play_arrow" label="Run" :loading="running"
             :disable="running" @click="run"/>
      <q-btn v-if="running" color="red" icon="stop" label="Stop" @click="stop"/>
      <q-btn flat color="green" icon="content_copy" label="Copy" @click="copy"/>
      <q-space/>
      <span class="file-name">$ python3 puzzle.py</span>
    </div>

    <div class="editor">
      <table class="lines">
        <tr v-for="(line, i) in highlighted" :key="i">
          <td class="ln">{{ i + 1 }}</td>
          <td class="src hljs" v-html="line || ' '"></td>
        </tr>
      </table>
    </div>

    <div class="console q-mt-md">
      <div class="console-head row items-center">
        <q-icon name="terminal" class="q-mr-sm"/> Output
        <q-space/>
        <span v-if="status" class="status">{{ status }}</span>
        <q-btn v-if="output.length" flat dense size="sm" icon="delete" @click="output = []"/>
      </div>
      <pre class="console-body"><span v-if="!output.length" class="hint">Press Run to execute this solution in your browser (Python via Pyodide). It runs the real puzzle input from the repo.</span><span v-for="(o, i) in output" :key="i" :class="o.kind">{{ o.text }}
</span></pre>
    </div>
  </div>
</template>

<script setup>
import {computed, onBeforeUnmount, ref} from "vue";
import axios from "axios";
import hljs from "highlight.js/lib/core";

const props = defineProps({
  source: {type: String, required: true},
  year: {type: String, required: true},
  day: {type: String, required: true},
})

const code = computed(() => props.source)
const running = ref(false)
const status = ref("")
const output = ref([])

const highlighted = computed(() =>
    hljs.highlight(code.value, {language: "python"}).value.split("\n"))

const base = import.meta.env.BASE_URL
let worker = null
let cache = null

async function loadAssets() {
  if (!cache) {
    const [files, api] = await Promise.all([
      axios.get(`${base}data/${props.year}/${props.day}.files.json`),
      axios.get(`${base}data/aoc_api.py`, {responseType: "text", transformResponse: r => r}),
    ])
    cache = {files: files.data, api: api.data}
  }
  return cache
}

function push(kind, text) {
  output.value.push({kind, text})
}

function stop() {
  worker?.terminate()
  worker = null
  running.value = false
  status.value = "Stopped"
}

async function run() {
  output.value = []
  running.value = true
  status.value = "Preparing..."
  try {
    const assets = await loadAssets()
    worker = new Worker(base + "pyodide-worker.js")
    worker.onmessage = ({data}) => {
      if (data.type === "status") status.value = data.text
      else if (data.type === "out") push("out", data.text)
      else if (data.type === "err") push("err", data.text)
      else if (data.type === "done") {
        running.value = false
        status.value = (data.failed ? "Failed" : "Finished") +
            (data.ms ? ` in ${Math.round(data.ms)} ms` : "")
        worker?.terminate()
        worker = null
      }
    }
    worker.onerror = (e) => {
      push("err", "Worker error: " + e.message)
      running.value = false
      status.value = "Failed"
    }
    worker.postMessage({code: code.value, files: assets.files, api: assets.api})
  } catch (e) {
    push("err", "Could not load puzzle data: " + e.message)
    running.value = false
    status.value = "Failed"
  }
}

function copy() {
  navigator.clipboard?.writeText(code.value)
}

onBeforeUnmount(() => worker?.terminate())
</script>

<style scoped>
.file-name { color: #6b8; font-size: .9rem; }
.editor {
  background: #1f2024;
  border: 1px solid var(--line);
  border-radius: 12px;
  overflow-x: auto;
  font-size: .85rem;
  line-height: 1.5;
}
.lines { border-collapse: collapse; width: 100%; font-family: "Source Code Pro", monospace; }
.ln {
  user-select: none;
  text-align: right;
  color: #567;
  padding: 0 12px;
  width: 1%;
  white-space: nowrap;
  border-right: 1px solid #333;
  vertical-align: top;
}
.src { white-space: pre; padding: 0 12px; background: transparent !important; }
.console { border: 1px solid var(--line); border-radius: 12px; background: #17181b; }
.console-head { padding: 6px 12px; color: var(--green); border-bottom: 1px solid var(--line); }
.status { color: #8a8; font-size: .85rem; margin-right: 8px; }
.console-body {
  margin: 0;
  padding: 12px;
  min-height: 90px;
  max-height: 400px;
  overflow: auto;
  font-family: "Source Code Pro", monospace;
  font-size: .85rem;
  white-space: pre-wrap;
}
.out { color: #7fff7f; }
.err { color: #ff6b6b; }
.hint { color: #567; }
</style>
