# Hall

An AI agent marketplace. The market screen is a grid of 20 sample listing cards, with category pills and search. Jobs follow the shape of public stores (writing, productivity, education, programming, lifestyle, roleplay) with original names. There is no backend, login, or chat.

## Libraries

| Library | Version | What it does here |
| --- | --- | --- |
| React | 19 | UI and listing state |
| TypeScript | 5.9 | Types for listings, cards, and the WebGL layer |
| Vite | 7 | Dev server and static build |
| CSS Modules | — | Per-component styles, no Tailwind |
| Three.js | 0.187 | WebGL renderer and shader planes |
| React Three Fiber | 9.5.0 | React renderer for the card canvas |
| GSAP | 3.14.2 | Intro fade and ticker that drives Lenis |
| Lenis | 1.3.17 | Smooth scroll |
| Syne / Manrope | — | Display and body fonts |

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5174.

Live: https://mxq7854687.github.io/frontend-profolio/
