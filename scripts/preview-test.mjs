import { chromium } from 'playwright-core'

const browser = await chromium.launch({ channel: 'msedge', headless: true })
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } })
const errors = []
const bad = []
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text())
})
page.on('pageerror', (err) => errors.push('PAGEERROR: ' + err.message))
page.on('response', (res) => {
  if (res.status() >= 400) bad.push(`${res.status()}  ${res.url()}`)
})

await page.goto('http://127.0.0.1:4173/', { waitUntil: 'load', timeout: 60000 })
await page.waitForTimeout(1200)
if (await page.locator('.intro-overlay').isVisible()) {
  await page.locator('.intro-overlay .intro-crt__controls button', { hasText: 'SALTAR' }).click()
  await page.waitForTimeout(400)
}

await page.locator('#jugar').scrollIntoViewIfNeeded()
await page.waitForTimeout(600)
await page.locator('.crt__insert').click()
await page.waitForTimeout(1000)

const iframeHandle = await page.locator('.crt__iframe').elementHandle()
const frame = await iframeHandle.contentFrame()
await frame.waitForFunction(
  () => window.__rebobinarUnity !== undefined,
  null,
  { timeout: 180000 },
)
await frame.waitForTimeout(3000)

const gameState = await frame.evaluate(() => {
  const canvas = document.querySelector('canvas')
  return {
    unity: Boolean(window.__rebobinarUnity),
    loading: getComputedStyle(document.querySelector('#unity-loading')).display,
    canvas: { width: canvas.width, height: canvas.height },
  }
})
console.log('GAME:', JSON.stringify(gameState))

// Focus the canvas and advance the warning to the main menu.
await frame.locator('canvas').click({ position: { x: 400, y: 250 } })
await frame.waitForTimeout(1500)
await page.screenshot({ path: 'shots/preview-game.png' })

console.log('CONSOLE_ERRORS:', JSON.stringify(errors, null, 2))
console.log('BAD_RESPONSES:', JSON.stringify(bad, null, 2))
await browser.close()
