# Gowtham Alagarsamy — Portfolio

A high-end, dark-mode editorial portfolio for **Gowtham Alagarsamy, AI & Data Science Developer**.

Built with **React 19**, **Vite 8**, and **Tailwind CSS v4** — no UI kit, no animation library, just a small hand-written design system and a handful of purposeful components.

- **Live sections:** Hero · About · Selected Work · Skills · Journey · Contact
- **Theme:** `#0A0A0A` canvas, `#111111` cards, `#222222` hairlines, `#EDEDED` headings, `#A1A1AA` body, a silver/electric accent, and a feathered portrait that dissolves straight into the background.
- **Type:** Space Grotesk (display), Inter (body), JetBrains Mono (labels & years) served via Google Fonts.

---

## Quick start

```bash
npm install
npm run dev        # http://127.0.0.1:5173/my-portfolio/
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Production build → `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run deploy` | Build and publish `dist/` to the `gh-pages` branch |
| `npm run images` | Rebuild `portrait.webp` / `portrait.jpg` from `assets/portrait-source.png` |
| `npm run qa` | Visual QA at desktop / mobile / 320px → `screenshots/` + `report.json` |
| `npm run qa:responsive` | Hero fold + overlap checks at 4 more viewports |
| `npm run qa:interactions` | Nav, skip-link, copy-email, anchor-offset and link audit |
| `npm run qa:a11y` | axe-core audit (WCAG 2.x A/AA + best practices) |
| `npm run qa:all` | Everything above, in sequence |

> The QA scripts use Playwright with your installed Google Chrome and expect the dev server on `http://127.0.0.1:5173/my-portfolio/` (override with `PORTFOLIO_URL`, e.g. the production preview or live Pages URL). Artifacts in `screenshots/` are git-ignored.

---

## Editing content

**All copy, links, skills, projects and timeline entries live in one file: [`src/data/portfolio.js`](src/data/portfolio.js).** Change it there and every component picks it up.

A few values that deserve a quick check before launch:

| Item | Current value | Note |
| --- | --- | --- |
| Email | `gowthamofficial89@gmail.com` | Taken from public GitHub commit metadata — confirm or replace. |
| LinkedIn | `https://www.linkedin.com/in/gowtham-alagarsamy/` | **Guessed slug** — swap in your exact profile URL. |
| Education milestone | “AI & Data Science Foundations” | Generic wording — add your exact degree and institution. |
| Portrait | `assets/portrait-source.png` | Swap in a new photo, then run `npm run images`. |

The Work section leads with `featuredProject` — **AI-Powered Disease Detection**, a deep learning project with a retinal-scan SVG visual and Flask prediction web app. Below it, the grid is populated from the public GitHub profile (`gowtham8989a`): `content-discovery-app`, `ecommerce-fullstack-app`, `fullstack-store-app`, `springboot-rest-api`, and `octanet-web-internship`, followed by a “More on GitHub” card. Add or swap projects in `featuredProject` and the `projects` array in `src/data/portfolio.js`.

---

## Project structure

```
assets/
  portrait-source.png      Original portrait (source for the image pipeline)
public/
  favicon.svg
  images/
    portrait.webp          Feathered-alpha hero portrait (1320×1650, 4:5)
    portrait.jpg           Clean crop for Open Graph / fallback
scripts/
  process-portrait.mjs     Sharp crop, grade, and feathered-alpha generator
  visual-check.mjs         Responsive screenshots + layout diagnostics
  responsive-check.mjs     Short-laptop / tablet / large-desktop checks
  interaction-check.mjs    Keyboard, nav, clipboard, and link checks
  a11y-check.mjs           axe-core WCAG audit
src/
  main.jsx
  App.jsx                  Section composition
  index.css                Tailwind v4 theme tokens + editorial CSS
  data/portfolio.js        All site content
  components/
    Navbar.jsx             Fixed nav, scroll progress, active section, mobile overlay
    Hero.jsx               Full-viewport hero + blended portrait + credibility strip
    Marquee.jsx            Infinite focus strip
    About.jsx              Editorial bio, facts, pillars
    Projects.jsx           Featured project card (retinal-scan SVG) + work grid + GitHub CTA card
    Skills.jsx             Bento skill grid
    Timeline.jsx           Vertical milestones timeline
    Contact.jsx            Big CTA, copy-email, contact cards
    Footer.jsx
    SectionHeading.jsx     Shared section header
    Reveal.jsx             IntersectionObserver reveal (respects reduced motion)
    Icons.jsx              Inline SVG icon set
```

---

## Design & implementation notes

- **Portrait blending** — `scripts/process-portrait.mjs` crops the portrait to 4:5, cuts the bottom watermark out of frame, grades the backdrop down, and **bakes a feathered alpha mask** into `portrait.webp`. The CSS only adds a soft bottom fade and corner vignette, so there is no visible rectangle around the subject even before styles finish loading.
- **Hero on short laptops** — an unlayered `@media (min-width: 1024px) and (max-height: 880px)` rule compacts the hero so the name, headline, CTAs, portrait, and credibility strip all fit inside a 1280×720 or 1366×768 first viewport.
- **Work layout** — one full-width featured case study (retinal-scan SVG visual beside the copy, 5/7 split on desktop) sits above a 3×2 grid of project cards (two columns on tablet, one on phones). Every grid card stretches to equal height, with tags pinned to the bottom; the retinal orbit animation is disabled under reduced motion.
- **Motion** — reveals run through a single `IntersectionObserver` (`.reveal` → `.is-visible`); the marquee pauses on hover and turns off entirely under `prefers-reduced-motion`. All motion/reveal fallbacks are verified by the axe script under `reducedMotion: reduce`.
- **Accessibility** — skip link, visible `:focus-visible` rings, `inert` + scroll-lock + `Escape`/link/media-query close on the mobile menu, labelled icon links, and AA-checked micro-labels. Muted text uses two dedicated tokens (`--color-soft: #91919A`, `--color-dim: #85858D`) so 9–11px mono labels stay ≥ 4.5:1 on both `#0A0A0A` and `#111111`.
- **Nav offset** — `scroll-padding-top: 5.25rem`; sections land 84px below the fixed header when navigated via in-page links.

### QA snapshot

| Check | Result |
| --- | --- |
| Fonts loaded (Space Grotesk / Inter / JetBrains Mono) | ✅ desktop, 390px, 320px |
| Horizontal overflow | none at 1440, 1366, 1280, 768, 390, 320 |
| Console / page errors | none |
| Google Chrome screenshots | desktop sections, project cards, mobile sections, menu, 320px hero, footer |
| Short-laptop hero fold (1366×768, 1280×720) | credibility strip fully visible in first viewport |
| Mobile menu | opens, locks scroll, closes on link + Escape, restores scroll |
| Copy email | writes to clipboard, announces “Email copied”, reverts |
| axe-core WCAG 2.x A/AA + best-practice (desktop + mobile) | **0 violations** |

---

## Deploying

Live site: **https://gowtham8989a.github.io/my-portfolio/** — GitHub Pages project page served from the `gh-pages` branch of [`gowtham8989a/my-portfolio`](https://github.com/gowtham8989a/my-portfolio).

- **Source:** `main` branch. **Published output:** `gh-pages` branch (generated, do not edit by hand).
- **Base path:** `vite.config.js` sets `base: '/my-portfolio/'` to match the repo name. `index.html` asset URLs are rewritten by Vite, and the hero portrait prefixes `import.meta.env.BASE_URL`, so the build works under the subpath.
- **Deploy:** `npm run deploy` runs `npm run build` via `predeploy`, then pushes `dist/` to `gh-pages` with the `gh-pages` package.
- `og:url` and `og:image` in `index.html` point at the live GitHub Pages URL; update them if you move to a custom domain (and drop `base` in `vite.config.js` if the site moves to the domain root).

### Launch checklist

1. Confirm email, LinkedIn URL, and education details in `src/data/portfolio.js`.
2. `npm run build && npm run preview` — sanity check the production bundle at `http://127.0.0.1:4173/my-portfolio/`.
3. `npm run deploy` — rebuilds and publishes to `gh-pages`; allow a minute for Pages to refresh.

## Credits

- Portrait: Gowtham Alagarsamy (supplied photo).
- Typefaces: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [Inter](https://fonts.google.com/specimen/Inter), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) via Google Fonts.
- Icons: hand-drawn inline SVGs in `src/components/Icons.jsx`.
