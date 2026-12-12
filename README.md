# Pawan Kumar — portfolio

Single-page portfolio in cream, ink and brass: a three.js sculpture in the hero,
a notepad card that flips through roles, five skill doors that open into a
full-screen room with the skills laid out as cards, six project cards pulled
from GitHub, and a two-part code section (problem solving and development) read
live off Codolio. Dark mode hangs off a pull-cord on the right.

Live: https://pawan-portfolio-navy.vercel.app/

## Files

```
index.html              all markup (hero, doors, portal, work, code, story, contact)
assets/styles.css       design tokens at the top, then every section
assets/app.js           clock, role rotator, door portal, timeline, cord, three.js, counters
assets/img/*.webp       project card images (AI renders, 800x600)
build.py                inlines everything into dist/index.html
dist/index.html         the built single file that gets deployed
```

## Run locally

    python3 -m http.server 8000

Then open http://localhost:8000

## Build + deploy

    python3 build.py

`dist/index.html` is one self-contained file (about 225 KB) with the CSS, the JS
and the images inlined. Drag it onto https://vercel.com/new, or run `vercel` in
`dist/`. The current deploy is the Vercel project `pawan-portfolio`.

## Where to change things

- Colours and fonts: `:root` and `html[data-theme="dark"]` in `styles.css`
- Rotating roles in the notepad: the `.pad__word` spans in `index.html`, and the
  2.8s interval in `app.js`
- Skill doors: the five `.door` blocks in `index.html`, the room furniture inside
  `.door__room`, and the `SKILLS` object in `app.js`
- Project cards: the `.card` blocks in `index.html`
- DSA numbers: the `data-count` attribute and the `--w` widths on the bars in
  `index.html` (currently 471 solved, 169 active days, 552 submissions, 44 day
  streak, LeetCode 1572; topic and platform bars scaled to those counts)
- Timeline: `.tl__item` blocks, each with `data-year` and `data-range`
- Hero 3D: the three.js block at the end of `app.js` (`__sceneTheme` handles light
  and dark)
- Links: search for `github.com/Pawan-1809` in `index.html`

## Sources

- Numbers and links come from his own resume, his GitHub account (Pawan-1809) and
  his Codolio profile (codolio.com/profile/Pawan8710). No invented metrics.
- Card images are AI renders in the site palette, not app screenshots.
