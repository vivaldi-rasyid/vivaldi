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
  id: { head: 'Dari database<br>sampai tombolnya.', behind: 'Di balik', by: 'Cerita oleh Vivaldi Rasyid' },
  en: { head: 'From the database<br>up to the buttons.', behind: 'Behind', by: 'A story by Vivaldi Rasyid' },
}
// The words stay in the middle, because some apps cut the picture to a square.
const shelf = [['takar', 22, -70, 196, -9], ['myruang', 262, -148, 186, 7], ['samurai', 742, -152, 186, -7], ['sepuh', 984, -62, 196, 8], ['rangkap', 26, 372, 196, 8], ['talang', 276, 494, 186, -7], ['ketuk', 738, 494, 186, 7]]
const pictures = {}
for (const lang of ['id', 'en']) {
  const t = words[lang]
  pictures[`home-${lang}`] = page('#f3f0e8', '#17181a', `${shelf.map((b) => book(...b)).join('')}<div style="position:absolute;inset:0;display:grid;place-content:center;text-align:center"><h1 style="font-size:78px;line-height:1.02;font-weight:500">${t.head}</h1><p style="margin-top:24px">Vivaldi Rasyid</p></div>`)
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
