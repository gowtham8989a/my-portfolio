/**
 * Visual QA with Playwright + system Chrome.
 * Usage: npm run dev  (in one terminal), then: npm run qa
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
const report = { url: BASE, generatedAt: new Date().toISOString(), views: {} }

async function settle(page) {
  await page.waitForLoadState('networkidle')
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(1600)
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    const step = Math.max(360, window.innerHeight * 0.7)
    const max = document.documentElement.scrollHeight - window.innerHeight
    for (let y = 0; y <= max; y += step) {
      window.scrollTo(0, y)
      await new Promise((resolve) => setTimeout(resolve, 140))
    }
    window.scrollTo(0, max)
    await new Promise((resolve) => setTimeout(resolve, 500))
    window.scrollTo(0, 0)
    await new Promise((resolve) => setTimeout(resolve, 300))
  })
  await page.waitForTimeout(500)
}

async function diagnose(page, label) {
  const data = await page.evaluate(() => {
    const font = (family) => document.fonts.check(`16px "${family}"`)
    const vw = window.innerWidth
    const overflowing = []
    document.querySelectorAll('body *').forEach((el) => {
      const style = getComputedStyle(el)
      if (style.display === 'none' || style.visibility === 'hidden') return
      const rect = el.getBoundingClientRect()
      if (rect.width > 0 && (rect.right > vw + 1 || rect.left < -1)) {
        if (el.closest('#mobile-menu') || el.closest('.hero-glow') || el.closest('.portrait-halo')) return
        overflowing.push({
          tag: el.tagName.toLowerCase(),
          cls: typeof el.className === 'string' ? el.className.slice(0, 90) : '',
          left: Math.round(rect.left),
          right: Math.round(rect.right),
        })
      }
    })
    const img = document.querySelector('.portrait-img')
    return {
      title: document.title,
      fonts: {
        spaceGrotesk: font('Space Grotesk'),
        inter: font('Inter'),
        jetBrainsMono: font('JetBrains Mono'),
      },
      fontFaces: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family} ${f.weight}`),
      viewport: { width: vw, height: window.innerHeight },
      document: {
        scrollWidth: document.documentElement.scrollWidth,
        scrollHeight: document.documentElement.scrollHeight,
        horizontalOverflow: document.documentElement.scrollWidth > vw,
      },
      hero: (() => {
        const hero = document.getElementById('home')
        const r = hero.getBoundingClientRect()
        const h1 = hero.querySelector('h1')
        return { height: Math.round(r.height), h1FontSize: getComputedStyle(h1).fontSize, h1FontFamily: getComputedStyle(h1).fontFamily }
      })(),
      portrait: img
        ? {
            src: img.getAttribute('src'),
            natural: `${img.naturalWidth}x${img.naturalHeight}`,
            loaded: img.complete && img.naturalWidth > 0,
            box: `${Math.round(img.getBoundingClientRect().width)}x${Math.round(img.getBoundingClientRect().height)}`,
          }
        : null,
      sections: ['home', 'about', 'work', 'skills', 'journey', 'contact'].map((id) => {
        const el = document.getElementById(id)
        return el ? { id, top: Math.round(el.getBoundingClientRect().top + window.scrollY), height: Math.round(el.getBoundingClientRect().height) } : null
      }),
      overflowingCount: overflowing.length,
      overflowing: overflowing.slice(0, 12),
    }
  })
  report.views[label] = data
  return data
}

/* ---------------------------- Desktop ---------------------------- */
{
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })
  const page = await context.newPage()
  const errors = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`)
  })
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`))
  page.on('requestfailed', (req) => errors.push(`requestfailed: ${req.url()} ${req.failure()?.errorText || ''}`))

  await page.goto(BASE, { waitUntil: 'domcontentloaded' })
  await settle(page)
  await page.screenshot({ path: path.join(outDir, 'desktop-hero.png') })

  await scrollThrough(page)
  const before = await diagnose(page, 'desktop')
  await page.screenshot({ path: path.join(outDir, 'desktop-full.png'), fullPage: true })

  const shots = [
    ['about', 'desktop-about.png'],
    ['work', 'desktop-work.png'],
    ['skills', 'desktop-skills.png'],
    ['journey', 'desktop-journey.png'],
    ['contact', 'desktop-contact.png'],
  ]
  for (const [id, file] of shots) {
    await page.evaluate((sectionId) => {
      const el = document.getElementById(sectionId)
      window.scrollTo({ top: el.offsetTop - 70, behavior: 'instant' })
    }, id)
    await page.waitForTimeout(750)
    await page.screenshot({ path: path.join(outDir, file) })
  }

  // Full-length shots of the featured card and the first two grid cards for close inspection.
  for (let i = 0; i < 3; i += 1) {
    const card = page.locator('.project-card').nth(i)
    await card.scrollIntoViewIfNeeded()
    await page.waitForTimeout(700)
    await card.screenshot({ path: path.join(outDir, `desktop-project-${i + 1}.png`) })
  }

  report.views.desktop.errors = errors
  report.views.desktop.overflowSummary = { count: before.overflowingCount, items: before.overflowing }
  await context.close()
}

/* ----------------------------- Mobile ---------------------------- */
{
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
  })
  const page = await context.newPage()
  const errors = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`)
  })
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`))

  await page.goto(BASE, { waitUntil: 'domcontentloaded' })
  await settle(page)
  await page.screenshot({ path: path.join(outDir, 'mobile-hero.png') })
  await diagnose(page, 'mobile')

  await scrollThrough(page)
  await page.screenshot({ path: path.join(outDir, 'mobile-full.png'), fullPage: true, scale: 'css' })

  for (const id of ['about', 'work']) {
    await page.evaluate((sectionId) => {
      const el = document.getElementById(sectionId)
      window.scrollTo({ top: el.offsetTop - 64, behavior: 'instant' })
    }, id)
    await page.waitForTimeout(750)
    await page.screenshot({ path: path.join(outDir, `mobile-${id}.png`) })
  }

  const firstCard = page.locator('.project-card').first()
  await firstCard.scrollIntoViewIfNeeded()
  await page.waitForTimeout(700)
  await firstCard.screenshot({ path: path.join(outDir, 'mobile-project-1.png') })

  for (const id of ['skills', 'journey', 'contact']) {
    await page.evaluate((sectionId) => {
      const el = document.getElementById(sectionId)
      window.scrollTo({ top: el.offsetTop - 64, behavior: 'instant' })
    }, id)
    await page.waitForTimeout(750)
    await page.screenshot({ path: path.join(outDir, `mobile-${id}.png`) })
  }

  // Mobile menu behaviour
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(300)
  await page.locator('button[aria-controls="mobile-menu"]').click()
  await page.waitForTimeout(500)
  await page.screenshot({ path: path.join(outDir, 'mobile-menu.png') })
  const menuState = await page.evaluate(() => {
    const button = document.querySelector('button[aria-controls="mobile-menu"]')
    const menu = document.getElementById('mobile-menu')
    return {
      expanded: button.getAttribute('aria-expanded'),
      bodyOverflow: getComputedStyle(document.body).overflow,
      menuVisibility: getComputedStyle(menu).visibility,
      menuOpacity: getComputedStyle(menu).opacity,
      menuLinks: menu.querySelectorAll('nav a').length,
    }
  })
  await page.locator('#mobile-menu nav a[href="#about"]').click()
  await page.waitForTimeout(900)
  const afterLink = await page.evaluate(() => ({
    expanded: document.querySelector('button[aria-controls="mobile-menu"]').getAttribute('aria-expanded'),
    bodyOverflow: getComputedStyle(document.body).overflow,
    hash: window.location.hash,
    aboutTop: Math.round(document.getElementById('about').getBoundingClientRect().top),
  }))
  report.views.mobileMenu = { menuState, afterLink }

  // Escape closes menu
  await page.locator('button[aria-controls="mobile-menu"]').click()
  await page.waitForTimeout(350)
  await page.keyboard.press('Escape')
  await page.waitForTimeout(350)
  report.views.mobileMenu.escapeCloses = await page.evaluate(
    () => document.querySelector('button[aria-controls="mobile-menu"]').getAttribute('aria-expanded'),
  )

  report.views.mobile.errors = errors
  await context.close()
}

/* ------------------------- Small mobile (320px) ------------------- */
{
  const context = await browser.newContext({ viewport: { width: 320, height: 700 }, deviceScaleFactor: 1 })
  const page = await context.newPage()
  await page.goto(BASE, { waitUntil: 'domcontentloaded' })
  await settle(page)
  const data = await diagnose(page, 'small-mobile-320')
  await page.screenshot({ path: path.join(outDir, 'mobile-320-hero.png') })
  report.views['small-mobile-320'].overflowSummary = {
    count: data.overflowingCount,
    items: data.overflowing,
  }
  await context.close()
}

fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2))
await browser.close()

const summarize = (label) => {
  const v = report.views[label]
  if (!v) return
  console.log(`\n== ${label} ==`)
  console.log('fonts:', v.fonts)
  console.log('document:', v.document)
  console.log('hero:', v.hero)
  console.log('portrait:', v.portrait)
  console.log('overflowing:', v.overflowingCount, v.overflowing.slice(0, 5))
  if (v.errors?.length) console.log('errors:', v.errors)
}
summarize('desktop')
summarize('mobile')
summarize('small-mobile-320')
console.log('\nmobile menu:', report.views.mobileMenu)
console.log('\nReport written to screenshots/report.json')
