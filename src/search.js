// All-round search over years, titles and solutions (puzzle code + answers).
// Every whitespace-separated term must match somewhere in a day (AND), case-insensitive.

import {asImage} from './answer'

export const CATEGORIES = [
    {key: 'year', label: 'Year'},
    {key: 'title', label: 'Title'},
    {key: 'solution', label: 'Solution'},
]

const WEIGHT = {title: 4, year: 3, solution: 1}

export function escapeHtml(s) {
    return s.replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]))
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Wraps all occurrences of the terms in <mark>, escaping everything else. */
export function highlight(text, terms) {
    if (!terms.length) return escapeHtml(text)
    const re = new RegExp(terms.map(escapeRe).join('|'), 'gi')
    let out = '', last = 0, m
    while ((m = re.exec(text))) {
        out += escapeHtml(text.slice(last, m.index)) + '<mark>' + escapeHtml(m[0]) + '</mark>'
        last = m.index + m[0].length
        if (m[0].length === 0) re.lastIndex++
    }
    return out + escapeHtml(text.slice(last))
}

/** First code line (trimmed) containing any of the terms, with its line number. */
function codeSnippet(code, terms) {
    const lines = code.split('\n')
    for (let i = 0; i < lines.length; i++) {
        const l = lines[i].toLowerCase()
        if (terms.some(t => l.includes(t))) {
            const text = lines[i].trim()
            return {line: i + 1, text: text.length > 120 ? text.slice(0, 120) + '…' : text}
        }
    }
    return null
}

export function search(docs, query, enabled) {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
    if (!terms.length) return {terms, results: []}

    const results = []
    for (const d of docs) {
        const fields = {
            year: d.year,
            title: d.title.toLowerCase(),
            solution: `${asImage(d.part1) ? '' : d.part1 ?? ''}\n${asImage(d.part2) ? '' : d.part2 ?? ''}\n${d.code}`.toLowerCase(),
        }
        const active = CATEGORIES.map(c => c.key).filter(k => enabled.has(k))
        // each term has to hit at least one enabled category
        const hits = new Set()
        let ok = true
        for (const t of terms) {
            const cats = active.filter(k => fields[k].includes(t))
            if (!cats.length) { ok = false; break }
            cats.forEach(k => hits.add(k))
        }
        if (!ok) continue
        results.push({
            ...d,
            matches: CATEGORIES.map(c => c.key).filter(k => hits.has(k)),
            snippet: hits.has('solution') ? codeSnippet(d.code, terms) : null,
            score: [...hits].reduce((a, k) => a + WEIGHT[k], 0),
        })
    }
    results.sort((a, b) => b.score - a.score || b.year.localeCompare(a.year) || a.day.localeCompare(b.day))
    return {terms, results}
}
