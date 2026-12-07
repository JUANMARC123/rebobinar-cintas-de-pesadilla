import { chromium } from 'playwright-core'

const browser = await chromium.launch({ channel: 'msedge', headless: true })
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  hasTouch: true,
  locale: 'es-ES',
})
const page = await context.newPage()
await page.goto('http://127.0.0.1:5173/', { waitUntil: 'load' })
await page.waitForTimeout(800)
if (await page.locator('.intro-overlay').isVisible()) {
  await page.locator('.intro-overlay .intro-crt__controls button', { hasText: 'SALTAR' }).click()
  await page.waitForTimeout(400)
}

const targets = [
  ['jugar', '#jugar-title'],
  ['trailer', '#trailer-title'],
  ['descargar', '#descargar-title'],
  ['gdd', '#gdd-title'],
  ['controles', '#controles-title'],
]

for (const [id, titleSel] of targets) {
  await page.locator('.menu-button').click()
  await page.waitForTimeout(250)
  await page.locator(`.nav a[href="#${id}"]`).click()
  await page.waitForTimeout(1400)
  const title = await page.locator(titleSel).boundingBox()
  const section = await page.locator(`#${id}`).boundingBox()
  const ok = Boolean(title) && title.y >= 76
  console.log(
    `${ok ? 'PASS' : 'FAIL'}  #${id} — title.y=${title?.y.toFixed(1)} section.y=${section?.y.toFixed(1)}`,
  )
}

// Skip link accessibility
await page.evaluate(() => window.scrollTo(0, 0))
await page.waitForTimeout(300)
await page.keyboard.press('Tab')
await page.waitForTimeout(200)
const skipFocused = await page.evaluate(() => document.activeElement?.className)
console.log(`${skipFocused === 'skip-link' ? 'PASS' : 'FAIL'}  Primer Tab enfoca el skip link (${skipFocused})`)

// Gallery CTA and GDD link anchors
for (const [href, id] of [
  ['#trailer', 'trailer'],
  ['#gdd', 'gdd'],
]) {
  await page.evaluate((h) => {
    const el = document.querySelector(`a[href="${h}"]`)
    el?.click()
  }, href)
  await page.waitForTimeout(1200)
  const section = await page.locator(`#${id}`).boundingBox()
  console.log(`${section && section.y >= 70 ? 'PASS' : 'FAIL'}  enlace ${href} → section.y=${section?.y.toFixed(1)}`)
}

await browser.close()
