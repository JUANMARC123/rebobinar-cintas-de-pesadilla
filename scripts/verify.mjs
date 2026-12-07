import { chromium } from 'playwright-core'
import fs from 'node:fs'

const OUT = 'shots'
const BASE = process.env.LOCAL_URL || 'http://localhost:5173/'
fs.mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({ channel: 'msedge', headless: true })
const results = []
const check = (name, ok, detail = '') => {
  results.push({ name, ok, detail })
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`)
}

const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  locale: 'es-ES',
})
const page = await context.newPage()
const errors = []
const failed = []
page.on('console', (msg) => {
  if (msg.type() === 'error') errors.push(msg.text())
})
page.on('pageerror', (err) => errors.push('PAGEERROR: ' + err.message))
page.on('requestfailed', (req) => failed.push(`${req.url()} :: ${req.failure()?.errorText}`))

await page.goto(BASE, { waitUntil: 'load' })
await page.waitForTimeout(1000)

check('Título del documento', (await page.title()).includes('Rebobinar'))

check('Intro visible en la primera visita', await page.locator('.intro-overlay').isVisible())
await page.screenshot({ path: `${OUT}/06-intro-check.png` })

await page.locator('.intro-overlay .intro-crt__controls button', { hasText: 'SALTAR' }).click()
await page.waitForTimeout(400)
check(
  'Intro se cierra con SALTAR',
  (await page.locator('.intro-overlay').count()) === 0,
)
check(
  'Intro marcada como vista',
  (await page.evaluate(() => sessionStorage.getItem('rebobinar:intro'))) === 'seen',
)

const sections = ['jugar', 'trailer', 'descargar', 'gdd', 'controles', 'historia', 'galeria']
for (const id of sections) {
  await page.locator('#' + id).scrollIntoViewIfNeeded()
  await page.waitForTimeout(600)
}

const brokenImgs = await page.evaluate(() =>
  Array.from(document.images)
    .filter((img) => !img.complete || img.naturalWidth === 0)
    .map((img) => img.currentSrc || img.src),
)
check('Todas las imágenes cargan', brokenImgs.length === 0, brokenImgs.join(' | '))

await page.evaluate(() => window.scrollTo(0, 0))
await page.waitForTimeout(400)
await page.locator('.nav a[href="#trailer"]').click()
await page.waitForTimeout(1300)
const trailerTitleBox = await page.locator('#trailer-title').boundingBox()
check(
  'Título del tráiler visible bajo el header',
  Boolean(trailerTitleBox) && trailerTitleBox.y >= 76,
  JSON.stringify(trailerTitleBox),
)

await page.locator('.video-shell__play').click()
await page.waitForTimeout(1000)
const videoState = await page.evaluate(() => {
  const v = document.querySelector('.video-shell__screen video')
  return v ? { paused: v.paused, time: v.currentTime, duration: v.duration } : null
})
check('El tráiler se reproduce', Boolean(videoState) && !videoState.paused, JSON.stringify(videoState))

await page.evaluate(() => document.querySelector('.video-shell__screen video')?.pause())
await page.locator('.chapters button', { hasText: 'El Origen' }).click()
await page.waitForTimeout(800)
const seekTime = await page.evaluate(
  () => document.querySelector('.video-shell__screen video')?.currentTime ?? -1,
)
check('El capítulo El Origen salta a ~19 s', seekTime > 17 && seekTime < 24, String(seekTime))

const gddHrefs = await page
  .locator('.gdd-doc a.btn')
  .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''))
check(
  'Enlace del GDD completo apunta al PDF',
  gddHrefs.some((href) => href.includes('Rebobinar_Game_Design_Document.pdf')),
  gddHrefs.join(' | '),
)
check(
  'Enlace del High Concept apunta al PDF',
  gddHrefs.some((href) => href.includes('GDD_Rebobinar_v1.0.pdf')),
  gddHrefs.join(' | '),
)
check('La sección GDD muestra dos documentos', (await page.locator('.gdd-doc').count()) === 2)
const gddResp = await page.request.get(
  new URL('./docs/Rebobinar_Game_Design_Document.pdf', page.url()).href,
)
check(
  'PDF del GDD completo responde 200',
  gddResp.status() === 200,
  `${gddResp.status()} ${gddResp.headers()['content-type']}`,
)
const highConceptResp = await page.request.get(
  new URL('./docs/GDD_Rebobinar_v1.0.pdf', page.url()).href,
)
check(
  'PDF del High Concept responde 200',
  highConceptResp.status() === 200,
  `${highConceptResp.status()} ${highConceptResp.headers()['content-type']}`,
)
const team = await page.locator('.footer__member').allTextContents()
const expectedTeam = [
  'Iris Calizaya Condori',
  'Mathias Adrian Pedraza Meyer',
  'Juan Marcos Sirpa Canqui',
]
check(
  'Nombres del equipo en el footer',
  expectedTeam.every((person) => team.includes(person)),
  team.join(' | '),
)

const trailerResp = await page.request.get(new URL('./media/trailer.mp4', page.url()).href)
check(
  'Vídeo del tráiler responde 200',
  trailerResp.status() === 200,
  `${trailerResp.status()} ${trailerResp.headers()['content-type']}`,
)
const vttResp = await page.request.get(new URL('./media/trailer.vtt', page.url()).href)
check(
  'Subtítulos VTT responden 200',
  vttResp.status() === 200,
  `${vttResp.status()} ${vttResp.headers()['content-type']}`,
)

check(
  'Botón de descarga en preparación',
  (await page.locator('.download-actions button.btn--disabled').count()) === 1,
)
const releasesHref = await page.locator('.download-actions a.btn--ghost').first().getAttribute('href')
check('Enlace a GitHub Releases', Boolean(releasesHref?.includes('/releases')), releasesHref ?? '')

await page.locator('.footer__col button', { hasText: 'Ver intro' }).click()
await page.waitForTimeout(500)
check('Intro se reabre desde el footer', await page.locator('.intro-overlay').isVisible())
await page.keyboard.press('Escape')
await page.waitForTimeout(400)
check('Intro se cierra con Escape', (await page.locator('.intro-overlay').count()) === 0)

check('Sin errores de consola', errors.length === 0, errors.join(' | '))
check('Sin peticiones fallidas', failed.length === 0, failed.join(' | '))

const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  locale: 'es-ES',
  isMobile: true,
  hasTouch: true,
})
const mp = await mobile.newPage()
await mp.goto(BASE, { waitUntil: 'load' })
await mp.waitForTimeout(900)
if (await mp.locator('.intro-overlay').isVisible()) {
  await mp.locator('.intro-overlay .intro-crt__controls button', { hasText: 'SALTAR' }).click()
  await mp.waitForTimeout(400)
}
await mp.screenshot({ path: `${OUT}/m-01-hero.png` })

await mp.locator('.menu-button').click()
await mp.waitForTimeout(400)
check('Menú móvil se abre', await mp.locator('.nav.is-open').isVisible())
await mp.screenshot({ path: `${OUT}/m-02-menu.png` })
await mp.locator('.nav a[href="#jugar"]').click()
await mp.waitForTimeout(1000)
check(
  'Menú móvil se cierra al navegar',
  !(await mp.locator('.nav').evaluate((el) => el.classList.contains('is-open'))),
)
await mp.evaluate(() => window.scrollBy(0, -88))
await mp.waitForTimeout(300)
await mp.screenshot({ path: `${OUT}/m-03-jugar.png` })

const mobileSections = [
  ['trailer', 'm-04-trailer'],
  ['descargar', 'm-05-descargar'],
  ['gdd', 'm-06-gdd'],
  ['controles', 'm-07-controles'],
  ['historia', 'm-08-historia'],
  ['galeria', 'm-09-galeria'],
]
for (const [id, file] of mobileSections) {
  await mp.locator('#' + id).scrollIntoViewIfNeeded()
  await mp.evaluate(() => window.scrollBy(0, -88))
  await mp.waitForTimeout(700)
  await mp.screenshot({ path: `${OUT}/${file}.png` })
}

await mp.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
await mp.waitForTimeout(600)
await mp.screenshot({ path: `${OUT}/m-10-footer.png` })

await browser.close()
const failures = results.filter((r) => !r.ok)
console.log(`\nSUMMARY: ${failures.length} fallos de ${results.length} comprobaciones`)
