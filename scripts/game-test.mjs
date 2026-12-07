import { chromium } from 'playwright-core'

const browser = await chromium.launch({ channel: 'msedge', headless: true })
const page = await browser.newPage({ viewport: { width: 1000, height: 700 } })
const errors = []
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text())
})
page.on('pageerror', (err) => errors.push('PAGEERROR: ' + err.message))
page.on('requestfailed', (req) => errors.push(`REQFAIL: ${req.url()} ${req.failure()?.errorText}`))

await page.goto('http://127.0.0.1:5173/game/index.html', { waitUntil: 'load', timeout: 60000 })
await page.waitForFunction(
  () => window.__rebobinarUnity !== undefined,
  null,
  { timeout: 180000 },
)
await page.waitForTimeout(4000)

const state = await page.evaluate(() => {
  const canvas = document.querySelector('canvas')
  return {
    unity: Boolean(window.__rebobinarUnity),
    loading: getComputedStyle(document.querySelector('#unity-loading')).display,
    canvas: {
      bufferWidth: canvas.width,
      bufferHeight: canvas.height,
      clientWidth: canvas.clientWidth,
      clientHeight: canvas.clientHeight,
    },
  }
})
console.log('STATE:', JSON.stringify(state, null, 2))
await page.screenshot({ path: 'shots/game-01.png' })

await page.locator('canvas').click({ position: { x: 500, y: 320 } })
await page.waitForTimeout(1200)
await page.screenshot({ path: 'shots/game-02.png' })

console.log('ERRORS:', JSON.stringify(errors, null, 2))
await browser.close()
