// Draws the pictures that show when somebody shares a link, and shrinks the pictures in the stories.
// Needs Chrome; run again when a cover, a name or a story changes.
import { chromium } from 'playwright-core'
import fs from 'node:fs'
import { projects } from '../src/projects.ts'
import { stories } from '../src/stories.ts'

const root = new URL('..', import.meta.url)
const b64 = (path) => fs.readFileSync(new URL(path, root)).toString('base64')
const font = `@font-face{font-family:T;src:url(data:font/woff2;base64,${b64('node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2')});font-weight:100 900}`
const book = (id, x, y, width, turn) => `<img src="data:image/webp;base64,${b64(`public/covers/${id}.webp`)}" style="position:absolute;left:${x}px;top:${y}px;width:${width}px;rotate:${turn}deg;border-radius:3px 8px 8px 3px;box-shadow:0 14px 30px rgb(58 44 28/.34)">`
const page = (back, text, inside) => `<style>${font}*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;position:relative;background:${back};color:${text};font:600 34px/1.25 T;letter-spacing:-.02em}h1{font-size:112px;line-height:.98;letter-spacing:-.055em;font-weight:600}</style>${inside}`

const words = {
  id: { home: 'portofolio', behind: 'Di balik', by: 'Cerita oleh Vivaldi Rasyid' },
  en: { home: 'portfolio', behind: 'Behind', by: 'A story by Vivaldi Rasyid' },
}
// The owner's picture. Its Sepuh book was misspelled, so the name is drawn again as on the real cover.
const cover = `<svg viewBox="0 75 2000 1050" width="1200" height="630" style="position:absolute;inset:0">
  <filter id="soft"><feGaussianBlur stdDeviation="6"/></filter>
  <image href="data:image/jpeg;base64,${b64('art/cover.jpg')}" width="2000" height="1125"/>
  <g transform="translate(1510 326.7) rotate(-14.6) scale(.289) translate(-82 -318)">
    <path d="M150 60h388v206H150z" fill="#d1eae4" filter="url(#soft)"/>
    <g transform="translate(26 44) scale(.9)"><text x="58" y="190" font-family="Segoe UI" font-weight="600" font-size="172" letter-spacing="-6" fill="#12312f">Sepu</text>
    <path d="M462 64v126M462 128h62v62" fill="none" stroke="#00756a" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/></g>
  </g></svg>`
// The words and the boy stay in the middle, because some apps cut the picture to a square.
const pictures = {}
for (const lang of ['id', 'en']) {
  const t = words[lang]
  pictures[`home-${lang}`] = page('#f3f0e8', '#17181a', `${cover}<h1 style="position:absolute;left:0;right:0;top:56px;text-align:center;font-size:88px">vivaldi-rasyid<br><span style="color:#1c6e57">${t.home}</span></h1>`)
  for (const { id } of stories) {
    const p = projects.find((one) => one.id === id), [back, text, second, round] = p.panel
    pictures[`${id}-${lang}`] = page(back, text, `<i style="position:absolute;right:-120px;bottom:-190px;width:480px;height:480px;border-radius:50%;background:${round}"></i>${book(id, 796, 86, 328, 6)}<div style="position:absolute;left:76px;top:0;bottom:0;display:grid;align-content:center"><p style="font-size:58px;letter-spacing:-.045em">${t.behind}</p><h1 style="font-size:168px;color:${second}">${p.name}</h1><p style="margin-top:34px">${t.by}</p></div>`)
  }
}

const browser = await chromium.launch({ channel: 'chrome' })
fs.mkdirSync(new URL('public/share/', root), { recursive: true })
await Promise.all(Object.entries(pictures).map(async ([name, html]) => {
  const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  await tab.setContent(html)
  await tab.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((image) => image.decode())]))
  const file = await tab.screenshot({ type: 'jpeg', quality: 84 })
  fs.writeFileSync(new URL(`public/share/${name}.jpg`, root), file)
  console.log(name, file.length)
}))

const tab = await browser.newPage()
for (const { picture } of stories.flatMap((s) => s.parts)) {
  if (!picture) continue
  const data = await tab.evaluate(async ([src, w, h]) => {
    const image = new Image(); image.src = src; await image.decode()
    const canvas = document.createElement('canvas'); canvas.width = w; canvas.height = h
    canvas.getContext('2d').drawImage(image, 0, 0, w, h)
    return canvas.toDataURL('image/webp', 0.82)
  }, [`data:image/jpeg;base64,${b64(`art/stories/${picture.file}.jpg`)}`, picture.width, picture.height])
  fs.mkdirSync(new URL('public/stories/', root), { recursive: true })
  fs.writeFileSync(new URL(`public/stories/${picture.file}.webp`, root), Buffer.from(data.split(',')[1], 'base64'))
  console.log(picture.file, data.length)
}
await browser.close()
