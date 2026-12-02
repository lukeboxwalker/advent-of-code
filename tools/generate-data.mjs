// Builds static JSON for the site from the solutions on the master branch.
// Output: public/data/index.json and public/data/<year>/<day>.json
import {execFileSync} from 'node:child_process'
import {mkdirSync, rmSync, writeFileSync} from 'node:fs'
import {dirname, join} from 'node:path'
import {fileURLToPath} from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'public', 'data')

function git(...args) {
    return execFileSync('git', args, {cwd: root, stdio: ['ignore', 'pipe', 'ignore'], encoding: 'utf8', maxBuffer: 256 * 1024 * 1024})
}

function resolveRef() {
    for (const ref of ['master', 'origin/master']) {
        try {
            git('rev-parse', '--verify', ref)
            return ref
        } catch (e) { /* try next */ }
    }
    throw new Error('Neither master nor origin/master found')
}

const ref = resolveRef()
const show = (path) => {
    try {
        return git('show', `${ref}:${path}`)
    } catch (e) {
        return null
    }
}

const allFiles = git('ls-tree', '-r', '--name-only', ref).split('\n').filter(Boolean)

const years = {}
for (const f of allFiles) {
    const m = f.match(/^year_(\d{4})\/day_(\d{2})\//)
    if (m) (years[m[1]] ??= new Set()).add(m[2])
}

function parseSolution(text) {
    const get = (n) => {
        const m = (text ?? '').match(new RegExp(`Part ${n}:\s*(.*)`))
        const v = m ? m[1].trim() : ''
        return v === '' || v === '0' ? null : v
    }
    return {part1: get(1), part2: get(2)}
}

function parseTitle(readme, day) {
    const html = readme?.match(/<h1>(.*?)<\/h1>/s)
    const md = readme?.match(/^#\s+(.*)$/m)
    const raw = (html?.[1] ?? md?.[1] ?? `Day ${Number(day)}`)
    return raw.replace(/<[^>]+>/g, '').replace(/\s*🎄\s*$/u, '').trim()
}

rmSync(out, {recursive: true, force: true})
mkdirSync(out, {recursive: true})

mkdirSync(out, {recursive: true})
writeFileSync(join(out, 'aoc_api.py'), show('aoc/api.py') ?? '')

const index = []
const searchDocs = []
for (const year of Object.keys(years).sort((a, b) => b - a)) {
    const days = []
    let stars = 0
    for (const day of [...years[year]].sort()) {
        const base = `year_${year}/day_${day}`
        // README is only mined for the puzzle title; it is never shipped to the site.
        const readme = show(`${base}/README.md`)
        const code = show(`${base}/puzzle.py`)
        const {part1, part2} = parseSolution(show(`${base}/solution.txt`))
        const title = parseTitle(readme, day)
        const solved = part1 !== null
        stars += (part1 ? 1 : 0) + (part2 ? 1 : 0)
        days.push({day, title, part1, part2, solved})
        searchDocs.push({year, day, title, part1, part2, code: code ?? ''})

        mkdirSync(join(out, year), {recursive: true})
        // Data files the puzzle reads at runtime, so it can run in the browser.
        const files = {}
        for (const f of allFiles) {
            const m = f.match(new RegExp(`^${base}/([^/]+\.txt)$`))
            if (m && m[1] !== 'solution.txt') {
                const content = show(f)
                if (content !== null && content.length < 2_000_000) files[m[1]] = content
            }
        }
        writeFileSync(join(out, year, `${day}.files.json`), JSON.stringify(files))
        writeFileSync(join(out, year, `${day}.json`), JSON.stringify({
            year, day, title, part1, part2, code: code ?? ''
        }))
    }
    index.push({year, stars, solvedDays: days.filter(d => d.solved).length, days})
}

writeFileSync(join(out, 'search.json'), JSON.stringify(searchDocs))
writeFileSync(join(out, 'index.json'), JSON.stringify({generatedFrom: ref, years: index}))
console.log(`Generated data for ${index.map(y => `${y.year} (${y.stars}★)`).join(', ')} from ${ref}`)
