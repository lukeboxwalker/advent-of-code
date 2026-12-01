import {marked} from "marked";

const AOC = "https://adventofcode.com"

/**
 * Renders a puzzle README (Markdown or raw AoC HTML) to clean HTML:
 * drops the title heading, answer forms and share widgets, and makes links absolute.
 */
export function renderPuzzle(source) {
    const doc = new DOMParser().parseFromString(marked(source ?? ""), "text/html")
    const root = doc.body

    root.querySelectorAll("h1, form, input, button, script, .share, .share-content").forEach(el => el.remove())

    root.querySelectorAll("a[href]").forEach(a => {
        const href = a.getAttribute("href")
        if (href.startsWith("/")) a.setAttribute("href", AOC + href)
        if (/^https?:\/\//.test(a.getAttribute("href"))) {
            a.setAttribute("target", "_blank")
            a.setAttribute("rel", "noopener noreferrer")
        }
    })

    // Drop empty paragraphs left behind by removed elements.
    root.querySelectorAll("p").forEach(p => {
        if (!p.textContent.trim() && !p.querySelector("img")) p.remove()
    })

    return root.innerHTML
}

/** Renders a short markdown snippet (e.g. a year prolog). */
export function renderInline(source) {
    return renderPuzzle(source)
}
