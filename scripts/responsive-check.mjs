/**
 * Extra responsive QA across laptop / tablet / large-desktop viewports.
 * Usage: npm run dev (in one terminal), then: node scripts/responsive-check.mjs
 */
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'screenshots')
fs.mkdirSync(outDir, { recursive: true })

const BASE = process.env.PORTFOLIO_URL || 'http://127.0.0.1:5173/my-portfolio/'
const views = [
  { name: 'laptop-1366x768', width: 1366, height: 768 },
  { name: 'laptop-1280x720', width: 1280, height: 720 },
  { name: 'tablet-768x1024', width: 768, height: 1024 },
  { name: 'desktop-1920x1080', width: 1920, height: 1080 },
]

const browser = await chromium.launch({ channel: 'chrome', headless: true })
const results = {}

for (const view of views) {
  const context = await browser.newContext({ viewport: { width: view.width, height: view.height } })
  const page = await context.newPage()
  await page.goto(BASE, { waitUntil: 'domcontentloaded' })
  await page.waitForLoadState('networkidle')
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(1600)

  results[view.name] = await page.evaluate(() => {
    const q = (sel) => document.querySelector(sel)
    const rect = (el) => {
      const r = el.getBoundingClientRect()
      return { top: Math.round(r.top), bottom: Math.round(r.bottom), left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width), h: Math.round(r.height) }
    }
    const hero = q('#home')
    const facts = hero.querySelector('.hero-rise.grid')
    const h1 = hero.querySelector('h1')
    const portrait = hero.querySelector('figure')
    const buttons = hero.querySelector('a[href="#work"]')
    return {
      viewport: { w: window.innerWidth, h: window.innerHeight },
      doc: { scrollWidth: document.documentElement.scrollWidth, overflow: document.documentElement.scrollWidth > window.innerWidth },
      hero: rect(hero),
      facts: rect(facts),
      factsVisibleInFirstViewport: rect(facts).bottom <= window.innerHeight,
      h1Font: getComputedStyle(h1).fontSize,
      headlineFont: getComputedStyle(hero.querySelector('h1 + p')).fontSize,
      portrait: rect(portrait),
      buttons: rect(buttons),
      overlaps: rect(buttons).right > rect(portrait).left && rect(buttons).top < rect(portrait).bottom && window.innerWidth >= 1024,
    }
  })

  await page.screenshot({ path: path.join(outDir, `responsive-${view.name}.png`) })
  await context.close()
}

await browser.close()
fs.writeFileSync(path.join(outDir, 'responsive-report.json'), JSON.stringify(results, null, 2))
for (const [name, r] of Object.entries(results)) {
  console.log(`\n== ${name} ==`)
  console.log(JSON.stringify(r))
}
