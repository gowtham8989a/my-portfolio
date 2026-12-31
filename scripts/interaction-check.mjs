/**
 * Functional interaction checks + remaining screenshots (footer, mobile hero bottom).
 * Usage: npm run dev (in one terminal), then: node scripts/interaction-check.mjs
 */
import { chromium } from 'playwright'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'screenshots')
fs.mkdirSync(outDir, { recursive: true })
const BASE = process.env.PORTFOLIO_URL || 'http://127.0.0.1:5173/my-portfolio/'

const browser = await chromium.launch({ channel: 'chrome', headless: true })
const results = {}

/* ------------------------------ Desktop ------------------------------ */
{
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    permissions: ['clipboard-read', 'clipboard-write'],
  })
  const page = await context.newPage()
  const errors = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(1500)

  // Skip link is first focusable and becomes visible on focus
  await page.keyboard.press('Tab')
  await page.waitForTimeout(450)
  results.firstTab = await page.evaluate(() => {
    const el = document.activeElement
    const r = el.getBoundingClientRect()
    return { text: el.innerText.trim(), top: Math.round(r.top), visible: r.top >= 0 }
  })
  await page.keyboard.press('Tab') // move focus away

  // Hero CTA scroll
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(200)
  await page.locator('#home a[href="#work"]').click()
  await page.waitForTimeout(1400)
  results.afterViewWork = await page.evaluate(() => ({
    hash: location.hash,
    workTop: Math.round(document.getElementById('work').getBoundingClientRect().top),
    activeNav: document.querySelector('header nav a[aria-current="location"]')?.innerText.trim().replace(/\s+/g, ' '),
  }))

  // Active nav after navigating via header
  await page.locator('header nav a[href="#skills"]').click()
  await page.waitForTimeout(1400)
  results.afterSkillsNav = await page.evaluate(() => ({
    hash: location.hash,
    skillsTop: Math.round(document.getElementById('skills').getBoundingClientRect().top),
    activeNav: document.querySelector('header nav a[aria-current="location"]')?.innerText.trim().replace(/\s+/g, ' '),
  }))

  // Contact: copy email button + clipboard
  await page.locator('header nav a[href="#contact"]').first().click()
  await page.waitForTimeout(1400)
  const copyButton = page.locator('#contact button')
  await copyButton.click()
  await page.waitForTimeout(250)
  results.copyEmail = {
    buttonText: (await copyButton.innerText()).trim(),
    clipboard: await page.evaluate(() => navigator.clipboard.readText()),
    live: await copyButton.getAttribute('aria-live'),
  }
  await page.waitForTimeout(2400)
  results.copyEmail.revertsTo = (await copyButton.innerText()).trim()

  // Footer
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await page.waitForTimeout(900)
  await page.screenshot({ path: path.join(outDir, 'desktop-footer.png') })
  results.footer = await page.evaluate(() => {
    const footer = document.querySelector('footer')
    const r = footer.getBoundingClientRect()
    return { top: Math.round(r.top), height: Math.round(r.height), text: footer.innerText.trim().replace(/\s+/g, ' ') }
  })

  // Outbound links audit
  results.links = await page.evaluate(() =>
    [...document.querySelectorAll('a[href]')]
      .filter((a) => a.target === '_blank' || a.href.startsWith('mailto:'))
      .map((a) => ({
        text: a.innerText.trim().replace(/\s+/g, ' ').slice(0, 48),
        href: a.getAttribute('href'),
        rel: a.getAttribute('rel'),
      })),
  )

  results.errors = errors
  await context.close()
}

/* ------------------------- Mobile hero bottom ------------------------ */
{
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  })
  const page = await context.newPage()
  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(1500)
  await page.evaluate(() => window.scrollTo(0, 560))
  await page.waitForTimeout(500)
  await page.screenshot({ path: path.join(outDir, 'mobile-hero-bottom.png') })

  // Mobile footer
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await page.waitForTimeout(900)
  await page.screenshot({ path: path.join(outDir, 'mobile-footer.png') })
  results.mobileFooter = await page.evaluate(() => {
    const footer = document.querySelector('footer')
    return { width: Math.round(footer.getBoundingClientRect().width), scrollWidth: document.documentElement.scrollWidth }
  })
  await context.close()
}

await browser.close()
fs.writeFileSync(path.join(outDir, 'interaction-report.json'), JSON.stringify(results, null, 2))
console.log(JSON.stringify(results, null, 2))
