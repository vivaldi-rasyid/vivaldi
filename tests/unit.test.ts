import assert from 'node:assert/strict'
import fs from 'node:fs'
import { test } from 'node:test'
import { clear, KEYS, lanes, ring, spring, type Pose } from '../src/orbit.ts'
import { adikara, films, filters, game, projects } from '../src/projects.ts'
import { certificates } from '../src/certificates.ts'
import { pages, render, renderStory, site } from '../src/page.ts'
import { address, stories } from '../src/stories.ts'

const pose = (value: number) => Object.fromEntries(KEYS.map((key) => [key, value])) as Pose

test('books on the ring are the same distance apart along the path', () => {
  const path = ring(700, 400, 560, 340)
  const steps = Array.from({ length: 200 }, (_, i) => {
    const [a, b] = path.at(i / 200), [c, d] = path.at((i + 1) / 200)
    return Math.hypot(c - a, d - b)
  })
  const even = path.length / 200
  assert.ok(Math.max(...steps) < even * 1.05, 'no jump')
  assert.ok(Math.min(...steps) > even * 0.6, 'no standstill')
})

test('a book on the ring never covers the text, all the way round', () => {
  const box = { x: 640, y: 390, w: 330, h: 210 }, w = 110, h = 140
  const path = ring(640, 390, 500, 300)
  for (let i = 0; i < 1000; i++) {
    const [x, y] = clear(...path.at(i / 1000), w, h, box)
    assert.ok(Math.abs(x - box.x) >= box.w + w - 0.001 || Math.abs(y - box.y) >= box.h + h - 0.001, `turn ${i / 1000}`)
  }
})

test('on a phone a book changes lane only while it is out of sight', () => {
  const width = 375, book = 120
  for (let i = 0; i < 1000; i++) {
    const [x, y] = lanes(i / 1000, width, book, 150, 650), [x2, y2] = lanes((i + 1) / 1000, width, book, 150, 650)
    if (y !== y2) assert.ok([x, x2].every((v) => v < -book * 0.7 || v > width + book * 0.7), `changes lane at x ${x}`)
  }
})

test('a thrown book always comes home', () => {
  const p = pose(0), v = { ...pose(0), x: 4200, y: -4200, rz: 900 }, goal = pose(0)
  let frames = 0
  while (!spring(p, v, goal, 1 / 60) && frames < 600) frames++
  assert.ok(frames < 180, `${frames} frames`)
})

test('a slow frame does not make the springs explode', () => {
  const p = pose(0), v = pose(0), goal = pose(300)
  for (let i = 0; i < 100; i++) spring(p, v, goal, 2)
  for (const key of KEYS) assert.ok(Math.abs(p[key] - 300) < 1, key)
})

test('every project has its images, a real address and text in both languages', () => {
  for (const p of projects) {
    for (const folder of ['covers', 'shots']) assert.ok(fs.existsSync(new URL(`../public/${folder}/${p.id}.webp`, import.meta.url)), `${folder}/${p.id}`)
    assert.match(p.code, /^https:\/\/github\.com\/vivaldi-rasyid\//)
    for (const text of [p.line, p.body, p.shot, ...(p.aside ? [p.aside] : [])]) assert.ok(text.id && text.en && text.id !== text.en, p.id)
  }
  assert.equal(new Set(projects.map((p) => p.id)).size, projects.length)
  for (const filter of filters) assert.ok(projects.some(filter.has), filter.id)
})

test('every trailer and animation has a video and a still', () => {
  const files = [...projects.filter((p) => p.trailer).map((p) => `trailers/${p.id}`), ...films.map((f) => `shorts/${f.id}`), `trailers/${adikara.id}`, `trailers/${game.id}`]
  for (const file of files) for (const type of ['mp4', 'webp']) assert.ok(fs.existsSync(new URL(`../public/${file}.${type}`, import.meta.url)), `${file}.${type}`)
})

test('every story belongs to a project, has both languages, its two pages and its pictures', () => {
  const there = (path: string) => assert.ok(fs.existsSync(new URL('../' + path, import.meta.url)), path)
  for (const s of stories) {
    assert.ok(projects.some((p) => p.id === s.id), s.id)
    for (const text of [s.lead, ...s.parts.flatMap((p) => [p.head, ...p.text])]) assert.ok(text.id && text.en && text.id !== text.en, `${s.id}: ${text.id}`)
    for (const lang of ['id', 'en'] as const) there(`${address(lang, s.id).slice(1)}index.html`)
    for (const { picture } of s.parts) if (picture) there(`public/stories/${picture.file}.webp`)
  }
  assert.equal(pages.length, stories.length + 1)
})

test('the eleven certificates are listed, and each public link is its own', () => {
  const list = certificates.flatMap((c) => c.list), links = list.flatMap((c) => c.link ?? [])
  assert.equal(list.length, 11)
  assert.equal(new Set(links).size, 11)
  for (const link of links) assert.match(link, /^https:\/\/(www\.(dicoding|hackerrank)\.com\/certificates|cert\.efset\.org)\/\w+$|^\/certificates\/[a-z-]+\.webp$/)
})

for (const lang of ['id', 'en'] as const) {
  test(`${lang}: a shared link has a picture, an address and a language, on every page`, () => {
    for (const [i, html] of [render(lang), ...stories.map((s) => renderStory(lang, s.id))].entries()) {
      const meta = (name: string) => html.match(new RegExp(`<meta (?:property|name)="${name}" content="([^"]*)">`))?.[1]
      const picture = meta('og:image')!
      assert.ok(picture.startsWith(site + '/share/'))
      assert.ok(fs.statSync(new URL('../public' + picture.slice(site.length), import.meta.url)).size < 300_000, 'small enough for WhatsApp')
      assert.equal(meta('og:url'), site + pages[i][lang])
      assert.equal(meta('twitter:card'), 'summary_large_image')
      assert.ok(html.includes(`<link rel="canonical" href="${site + pages[i][lang]}">`))
      assert.match(html.slice(html.indexOf('id="kontak"')), /(Terbuka untuk magang, <em>proyek, dan freelance|Open to internships, <em>projects and freelance).*\n.*mailto:vivaldirasyid08@gmail\.com/)
      assert.doesNotMatch(html, /\u2014/)
    }
  })
  test(`${lang}: every link inside the page has somewhere to go`, () => {
    const html = render(lang)
    const ids = [...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1])
    assert.equal(new Set(ids).size, ids.length, 'ids are unique')
    for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(target), `#${target}`)
    assert.equal([...html.matchAll(/class="app /g)].length, projects.length)
  })
  test(`${lang}: credit, honesty lines and plain punctuation`, () => {
    const html = render(lang)
    assert.match(html, /Cheat Clip PRO<\/a> (karya|by) Johansa Juansaputra/)
    assert.match(html, lang === 'id' ? /Ini bukan situs resmi, dan semua orang di dalamnya karangan/ : /not an official site, and everybody in it is made up/)
    assert.match(html, /<a href="https:\/\/www\.linkedin\.com\/in\/mvivaldirasyid\/"[^>]*>vivaldi-rasyid<\/a>/)
    assert.doesNotMatch(html, /\u2014/)
    assert.doesNotMatch(html, /zenolarp|tiktok|youtube\.com\/(@|channel)/i, 'the films, not the channel')
    assert.deepEqual([...html.matchAll(/href="(https:\/\/www\.youtube\.com[^"]*)"/g)].map((m) => m[1]), films.flatMap((f) => f.youtube ?? []))
    const pictures = [...html.matchAll(/href="(\/certificates\/[^"]+)"/g)].map((m) => m[1])
    assert.equal(pictures.length, 3)
    for (const path of pictures) assert.ok(fs.existsSync(new URL('../public' + path, import.meta.url)), path)
  })
}

test('text colours are readable', () => {
  const css = fs.readFileSync(new URL('../src/style.css', import.meta.url), 'utf8')
  const token = (name: string) => css.match(new RegExp(`--${name}: (#\\w{6})`))![1]
  const light = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0)
  const ratio = (a: string, b: string) => { const [x, y] = [light(a), light(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05) }
  for (const [a, b] of [['ink', 'paper'], ['ink', 'page'], ['mute', 'paper'], ['mute', 'page'], ['green', 'paper'], ['green', 'page']]) assert.ok(ratio(token(a), token(b)) >= 4.5, `${a} on ${b}`)
  assert.ok(ratio(token('ink'), token('yellow')) >= 4.5)
  for (const { id, panel: [back, text, second] } of projects) for (const colour of [text, second]) assert.ok(ratio(colour, back) >= 4.5, `${id}: ${colour} on ${back}`)
})
