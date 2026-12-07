import { chromium } from 'playwright-core'

const URL = process.env.SITE_URL || 'https://juanmarc123.github.io/rebobinar-cintas-de-pesadilla/'
const results = []
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail })
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`)
}

async function run(name, channel) {
  console.log(`\n=== ${name} (${channel}) ===`)
  const browser = await chromium.launch({ channel, headless: true })
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    locale: 'es-ES',
  })
  const page = await context.newPage()
  page.setDefaultTimeout(60000)
  page.setDefaultNavigationTimeout(90000)

  const errors = []
  const bad = []
  const failed = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  page.on('pageerror', (err) => errors.push('PAGEERROR: ' + err.message))
  page.on('response', (res) => {
    if (res.status() >= 400) bad.push(`${res.status()} ${res.url()}`)
  })
  page.on('requestfailed', (req) => {
    const text = req.failure()?.errorText
    if (text !== 'net::ERR_ABORTED') failed.push(`${req.url()} :: ${text}`)
  })

  await page.goto(URL, { waitUntil: 'load' })
  await page.waitForTimeout(1500)
  check(`${name}: título`, (await page.title()).includes('Rebobinar'))
  check(`${name}: intro visible`, await page.locator('.intro-overlay').isVisible())
  if (await page.locator('.intro-overlay').isVisible()) {
    await page
      .locator('.intro-overlay .intro-crt__controls button', { hasText: 'SALTAR' })
      .click()
    await page.waitForTimeout(500)
  }
  check(`${name}: hero visible`, await page.locator('.hero').isVisible())
  await page.screenshot({ path: `shots/live-${name}-home.png` })

  await page.locator('#jugar').scrollIntoViewIfNeeded()
  await page.waitForTimeout(700)
  check(`${name}: botón insertar cinta`, await page.locator('.crt__insert').isVisible())
  await page.locator('.crt__insert').click()
  await page.waitForTimeout(1200)

  const iframeHandle = await page.locator('.crt__iframe').elementHandle()
  const frame = await iframeHandle.contentFrame()
  check(`${name}: iframe del juego`, Boolean(frame))
  if (!frame) {
    await browser.close()
    return
  }

  await frame.waitForFunction(
    () => window.__rebobinarUnity !== undefined,
    null,
    { timeout: 300000 },
  )
  await frame.waitForTimeout(3000)
  const game = await frame.evaluate(() => {
    const canvas = document.querySelector('canvas')
    return {
      unity: Boolean(window.__rebobinarUnity),
      loading: getComputedStyle(document.querySelector('#unity-loading')).display,
      width: canvas.width,
      height: canvas.height,
    }
  })
  check(`${name}: juego cargado`, game.unity && game.loading === 'none', JSON.stringify(game))
  await frame.locator('canvas').click({ position: { x: 420, y: 260 } })
  await frame.waitForTimeout(1500)
  await page.screenshot({ path: `shots/live-${name}-game.png` })
  await frame.locator('canvas').screenshot({ path: `shots/live-${name}-game-canvas.png` })

  await page.locator('#trailer').scrollIntoViewIfNeeded()
  await page.waitForTimeout(800)
  await page.locator('.video-shell__play').click()
  await page.waitForTimeout(1800)
  const video = await page.evaluate(() => {
    const v = document.querySelector('.video-shell__screen video')
    return v ? { paused: v.paused, time: v.currentTime, duration: v.duration } : null
  })
  check(`${name}: tráiler se reproduce`, Boolean(video) && !video.paused, JSON.stringify(video))
  await page.screenshot({ path: `shots/live-${name}-trailer.png` })

  await page.locator('#gdd').scrollIntoViewIfNeeded()
  await page.waitForTimeout(900)
  const gddCards = await page.locator('.gdd-doc').count()
  check(`${name}: dos documentos GDD`, gddCards === 2, `tarjetas: ${gddCards}`)
  await page.screenshot({ path: `shots/live-${name}-gdd.png` })

  const team = await page.locator('.footer__member').allTextContents()
  const expectedTeam = [
    'Iris Calizaya Condori',
    'Mathias Adrian Pedraza Meyer',
    'Juan Marcos Sirpa Canqui',
  ]
  check(
    `${name}: equipo en el footer`,
    expectedTeam.every((person) => team.includes(person)),
    team.join(' | '),
  )

  for (const [label, path] of [
    ['GDD completo', 'docs/Rebobinar_Game_Design_Document.pdf'],
    ['High Concept', 'docs/GDD_Rebobinar_v1.0.pdf'],
    ['tráiler', 'media/trailer.mp4'],
    ['juego (data)', 'game/Build/Rebobinar%20Cintas.data.unityweb'],
  ]) {
    const res = await page.request.head(URL + path)
    check(
      `${name}: ${label} responde 200`,
      res.status() === 200,
      `${res.status()} ${res.headers()['content-type']}`,
    )
  }

  check(`${name}: sin errores de consola`, errors.length === 0, errors.slice(0, 5).join(' | '))
  check(`${name}: sin respuestas 4xx/5xx`, bad.length === 0, bad.slice(0, 5).join(' | '))
  check(`${name}: sin fallos de red`, failed.length === 0, failed.slice(0, 5).join(' | '))

  await browser.close()
}

await run('edge', 'msedge')
await run('chrome', 'chrome')

const failures = results.filter((r) => !r.ok)
console.log(`\nSUMMARY: ${failures.length} fallos de ${results.length} comprobaciones`)
if (failures.length) process.exitCode = 1
