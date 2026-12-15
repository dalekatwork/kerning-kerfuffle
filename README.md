# Kerning Kerfuffle

A newspaper typesetting puzzle game with a real typesetting engine, running fully in the browser with no server. It's ten to press time: fit every story into its space on the page, with no rivers, widows or ugly gaps, before the presses roll.

Built with React, TypeScript, Tailwind and Vite.

## Run

```
npm install
npm run dev
```

Then open http://localhost:5173/.

## Current state

- Three made-up stories; one is picked at random on load, and New story picks another
- One column, with a width slider and a Justify switch
- Greedy line breaking: words go on a line until the next one doesn't fit
- Widths come from the browser's `canvas.measureText` and a system serif font, so results differ between machines
- Justified lines with spaces over twice their normal width are shaded as loose
- A dashed box of 18 lines; lines past it are shown as overset
- No hyphenation, kerning pairs, tracking, widows or orphans control, multiple columns or images
- Uses `Math.random`, so the story changes on every load

## Planned

- Knuth-Plass optimal line breaking, with badness and demerits
- Hyphenation with Liang's patterns and exception lists
- A bundled font with its metrics and kerning pairs read from the font file, so layouts match on every machine
- Tracking, word-spacing limits and optical margin alignment
- Widow, orphan and river detection
- A full page: multiple columns, story jumps, headlines, pull quotes and images with text wrap
- The editor's tools: cut words, swap synonyms, nudge tracking, all with a cost
- Seeded editions, scoring against the clock, PDF proofs, and a dev panel opened with `?dev`

## Licence

MIT
