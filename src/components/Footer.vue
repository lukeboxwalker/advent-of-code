<template>
  <footer class="footer">
    <a href="https://github.com/lukeboxwalker/advent-of-code" target="_blank" rel="noopener" class="pill">
      <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.72 1.22 1.88.87 2.34.66.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.59.83-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 0z"/>
      </svg>
      GitHub
    </a>
    <a href="https://adventofcode.com" target="_blank" rel="noopener" class="pill">
      <StarIcon/> adventofcode.com
    </a>
    <div class="joke muted">{{ joke }}</div>
  </footer>
</template>

<script setup>
const jokes = [
  "// TODO: fix off-by-one (again)",
  "while (!solved) { try_again(); }",
  "git commit -m \"it works, don't touch it\"",
  "sudo make me a sandwich",
  "/* here be dragons */",
  "return 0;  // Merry Christmas",
  "it works on my machine ¯\\_(ツ)_/¯",
]
const joke = jokes[Math.floor(Math.random() * jokes.length)]
import StarIcon from "./icons/StarIcon.vue"
</script>

<style scoped>
.footer {
  display: flex; justify-content: center; gap: 14px; flex-wrap: wrap;
  max-width: 980px; margin: 24px auto 0; padding: 28px 20px 40px;
  border-top: 1px solid var(--line);
}
.joke { flex-basis: 100%; text-align: center; font-size: .85rem; margin-top: 6px; }
</style>
