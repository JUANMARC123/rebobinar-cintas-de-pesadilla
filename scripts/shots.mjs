import { chromium } from 'playwright-core'
import fs from 'node:fs'

const OUT = 'shots'
fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({ channel: 'msedge', headless: true })
const errors = []

const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
  locale: 'es-ES',
})
const page = await context.newPage()
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text())
})
page.on('pageerror', (err) => errors.push('PAGEERROR: ' + err.message))

await page.goto('http://127.0.0.1:5173/', { waitUntil: 'load' })
await page.waitForTimeout(1400)
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: `${OUT}/01-intro.png` })

await page.evaluate(() => sessionStorage.setItem('rebobinar:intro', 'seen'))
await page.reload({ waitUntil: 'load' })
await page.waitForTimeout(1400)
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: `${OUT}/02-hero.png` })

const sections = ['jugar', 'trailer', 'descargar', 'gdd', 'controles', 'historia', 'galeria']
for (const id of sections) {
  const loc = page.locator(`#${id}`)
  await loc.scrollIntoViewIfNeeded()
  await page.waitForTimeout(800)
  await page.screenshot({ path: `${OUT}/03-${id}.png` })
}

await page.evaluate(() => window.scrollTo(0, 0))
await page.waitForTimeout(500)
await page.screenshot({ path: `${OUT}/04-full.png`, fullPage: true })

const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 1,
  isMobile: true,
  hasTouch: true,
  locale: 'es-ES',
})
const mobilePage = await mobile.newPage()
await mobilePage.goto('http://127.0.0.1:5173/', { waitUntil: 'load' })
await mobilePage.evaluate(() => sessionStorage.setItem('rebobinar:intro', 'seen'))
await mobilePage.reload({ waitUntil: 'load' })
await mobilePage.waitForTimeout(1400)
await mobilePage.evaluate(() => document.fonts.ready)
await mobilePage.screenshot({ path: `${OUT}/05-mobile.png`, fullPage: true })

console.log('ERRORS:', JSON.stringify(errors, null, 2))
await browser.close()
