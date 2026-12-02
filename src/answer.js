// Some puzzles answer with a picture (e.g. rendered letters). Those are stored in
// solution.txt as a base64 encoded image; detect that and turn it into a data URL.

// base64 prefixes of the file signatures: PNG, JPEG, GIF, WebP, SVG ("<svg")
const SIGNATURES = [
    ['iVBORw0KGgo', 'image/png'],
    ['/9j/', 'image/jpeg'],
    ['R0lGOD', 'image/gif'],
    ['UklGR', 'image/webp'],
    ['PHN2Zy', 'image/svg+xml'],
]

const DATA_URL = /^data:image\/[\w.+-]+;base64,[A-Za-z0-9+/]+={0,2}$/
const BASE64 = /^[A-Za-z0-9+/]+={0,2}$/

/** Returns a data URL if the answer is a base64 image, otherwise null. */
export function asImage(value) {
    if (typeof value !== 'string') return null
    const v = value.trim()
    if (DATA_URL.test(v)) return v
    if (v.length < 64 || v.length % 4 !== 0 || !BASE64.test(v)) return null
    const sig = SIGNATURES.find(([prefix]) => v.startsWith(prefix))
    return sig ? `data:${sig[1]};base64,${v}` : null
}
