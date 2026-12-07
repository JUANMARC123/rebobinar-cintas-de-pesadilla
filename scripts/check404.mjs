import { chromium } from 'playwright-core'

const browser = await chromium.launch({ channel: 'msedge', headless: true })
const page = await browser.newPage()
page.on('response', (res) => {
  if (res.status() >= 400) console.log(`${res.status()}  ${res.url()}`)
})
await page.goto('http://127.0.0.1:5173/game/index.html', { waitUntil: 'load', timeout: 60000 })
await page.waitForFunction(
  () => window.__rebobinarUnity !== undefined,
  null,
  { timeout: 180000 },
)
await page.waitForTimeout(2000)
await browser.close()
