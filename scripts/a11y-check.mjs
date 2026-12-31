/**
 * Accessibility audit with axe-core (WCAG 2.x A/AA + best practices).
 * Runs with prefers-reduced-motion so reveal-on-scroll content is visible immediately.
 * Usage: npm run dev (in one terminal), then: node scripts/a11y-check.mjs
 */
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const axePath = require.resolve('axe-core/axe.min.js')

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'screenshots')
fs.mkdirSync(outDir, { recursive: true })
const BASE = process.env.PORTFOLIO_URL || 'http://127.0.0.1:5173/my-portfolio/'

const browser = await chromium.launch({ channel: 'chrome', headless: true })
const report = {}

for (const view of [
  { name: 'desktop', width: 1440, height: 900, mobile: false },
  { name: 'mobile', width: 390, height: 844, mobile: true },
]) {
  const context = await browser.newContext({
    viewport: { width: view.width, height: view.height },
    reducedMotion: 'reduce',
    isMobile: view.mobile,
    hasTouch: view.mobile,
    deviceScaleFactor: 1,
  })
  const page = await context.newPage()
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(600)
  await page.addScriptTag({ path: axePath })

  // Assert reveal fallback is active under reduced motion
  const revealVisible = await page.evaluate(() => {
    const items = [...document.querySelectorAll('.reveal')]
    return { total: items.length, visible: items.filter((el) => Number(getComputedStyle(el).opacity) > 0.99).length }
  })

  const results = await page.evaluate(async () => {
    return await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] },
    })
  })

  report[view.name] = {
    revealVisible,
    violations: results.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      help: v.help,
      nodes: v.nodes.length,
      examples: v.nodes.slice(0, 8).map((n) => ({ target: n.target.join(' '), summary: n.failureSummary?.split('\n').slice(1, 3).join(' | ') })),
    })),
    passes: results.passes.length,
    incomplete: results.incomplete.map((i) => ({
      id: i.id,
      nodes: i.nodes.length,
      examples: i.nodes.map((n) => ({
        target: n.target.join(' ').slice(0, 140),
        summary: (n.any?.[0]?.message || n.message || '').slice(0, 220),
      })),
    })),
  }
  await context.close()
}

await browser.close()
fs.writeFileSync(path.join(outDir, 'a11y-report.json'), JSON.stringify(report, null, 2))
for (const [name, r] of Object.entries(report)) {
  console.log(`\n== ${name} == passes: ${r.passes}, reveal: ${r.revealVisible.visible}/${r.revealVisible.total}`)
  if (r.violations.length === 0) console.log('No violations.')
  for (const v of r.violations) {
    console.log(`- [${v.impact}] ${v.id} (${v.nodes} nodes): ${v.help}`)
    v.examples.slice(0, 4).forEach((ex) => console.log(`    ${ex.target} :: ${ex.summary}`))
  }
  if (r.incomplete.length) {
    console.log('incomplete:', r.incomplete.map((i) => `${i.id}(${i.nodes})`).join(', '))
    for (const inc of r.incomplete) {
      for (const ex of inc.examples.slice(0, 12)) console.log(`    ? ${ex.target} :: ${ex.summary}`)
    }
  }
}
