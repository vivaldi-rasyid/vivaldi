// Uses the built site and the Chrome that is already installed.
import assert from 'node:assert/strict'
import { after, before, describe, test } from 'node:test'
import { chromium } from 'playwright-core'
import { preview } from 'vite'

let server, browser
const url = 'http://127.0.0.1:3510'
before(async () => {
  server = await preview({ preview: { port: 3510, strictPort: true, host: '127.0.0.1' }, logLevel: 'error' })
  browser = await chromium.launch({ channel: 'chrome' })
})
after(async () => { await browser.close(); await server.close() })

const BOOKS = ['sepuh', 'ketuk', 'talang', 'rangkap', 'takar', 'myruang', 'samurai']
async function visit(options = {}, path = '/') {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, ...options })
  const page = await context.newPage()
  page.errors = []
  page.on('pageerror', (e) => page.errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && page.errors.push(m.text()))
  await page.goto(url + path)
  if (options.javaScriptEnabled !== false) { await page.waitForSelector('.ready'); await page.waitForTimeout(options.reducedMotion ? 200 : 2600) }
  return page
}
const done = async (page) => { assert.deepEqual(page.errors, []); await page.context().close() }
const middle = async (page, id) => { const b = await page.locator(`[data-id=${id}]`).boundingBox(); return [b.x + b.width / 2, b.y + b.height / 2] }
const title = (page) => page.textContent('.panel h2')
const closed = (page) => page.waitForFunction(() => document.querySelector('#reader').hidden)
const tidy = async (page) => { await page.click('[data-view=tidy]'); await page.waitForTimeout(1300) }

describe('the site', { concurrency: 4 }, () => {
  test('mouse: every book opens and closes again', async () => {
    const page = await visit()
    await tidy(page)
    for (const id of BOOKS) {
      await page.mouse.click(...await middle(page, id))
      await page.waitForSelector('#reader:not([hidden])')
      assert.equal((await title(page)).toLowerCase(), id)
      assert.ok(page.url().endsWith(`#${id}`))
      await page.click('#close')
      await closed(page)
      await page.waitForTimeout(900)
    }
    await done(page)
  })

  test('mouse: a floating book opens, the cover swings, and a click beside it closes it', async () => {
    const page = await visit()
    const before = await page.locator('[data-id=rangkap]').boundingBox()
    await page.mouse.click(before.x + before.width / 2, before.y + before.height / 2)
    await page.waitForTimeout(1700)
    const after = await page.locator('[data-id=rangkap]').boundingBox()
    assert.ok(after.height > before.height * 1.2, `comes closer: ${before.height} to ${after.height}`)
    assert.ok(await page.evaluate(() => Number(document.querySelector('[data-id=rangkap] .front').style.transform.match(/rotateY\((.+)deg/)[1]) < -158 * 0.8))
    assert.ok(await page.evaluate(() => document.querySelector('[data-id=rangkap] .page img').naturalWidth > 0), 'the page shows the app')
    await page.mouse.click(700, 30)
    await closed(page)
    await done(page)
  })

  test('mouse: a thrown book flies, does not open, and comes home', async () => {
    const page = await visit()
    await tidy(page)
    const [x, y] = await middle(page, 'talang')
    // Watched on every painted frame, so a slow machine cannot miss the flight.
    await page.evaluate(() => { const el = document.querySelector('[data-id=talang]'); window.far = 0; const look = () => { const b = el.getBoundingClientRect(); window.far = Math.max(window.far, b.x + b.width / 2); requestAnimationFrame(look) }; look() })
    await page.mouse.move(x, y); await page.mouse.down()
    for (let i = 1; i <= 8; i++) await page.mouse.move(x + i * 30, y - i * 22)
    await page.mouse.up()
    await page.waitForFunction((from) => window.far - from > 150, x)
    assert.ok(await page.evaluate(() => document.querySelector('#reader').hidden))
    await page.mouse.move(5, 400)
    await page.waitForTimeout(2200)
    const [home, homeY] = await middle(page, 'talang')
    assert.ok(Math.hypot(home - x, homeY - y) < 25, `home again: ${home - x}, ${homeY - y}`)
    await done(page)
  })

  test('keyboard: Tab reaches the books, Enter opens, arrows turn, Escape returns', async () => {
    const page = await visit()
    const reached = []
    for (let i = 0; i < 24 && reached.length < BOOKS.length; i++) {
      await page.keyboard.press('Tab')
      const id = await page.evaluate(() => document.activeElement.dataset.id)
      if (id) {
        reached.push(id)
        await page.waitForTimeout(500)
        const box = await page.locator(`[data-id=${id}]`).boundingBox()
        assert.ok(box.x > -40 && box.x + box.width < 1320, `${id} is on screen while focused`)
      }
    }
    assert.deepEqual(reached, BOOKS)
    await page.keyboard.press('Enter')
    assert.equal(await title(page), 'Samurai')
    await page.keyboard.press('ArrowRight')
    assert.equal(await title(page), 'Sepuh')
    await page.keyboard.press('ArrowLeft')
    assert.equal(await title(page), 'Samurai')
    for (let i = 0; i < 9; i++) {
      await page.keyboard.press('Tab')
      assert.ok(await page.evaluate(() => document.activeElement === document.body || document.querySelector('#reader').contains(document.activeElement)), 'focus stays in the open book')
    }
    await page.keyboard.press('Escape')
    await closed(page)
    assert.equal(await page.evaluate(() => document.activeElement.dataset.id), 'samurai')
    await done(page)
  })

  test('the menu leads to all five parts, on a phone too', async () => {
    for (const viewport of [{ width: 1280, height: 800 }, { width: 320, height: 640 }]) {
      const page = await visit({ viewport })
      assert.deepEqual(await page.locator('nav.pill a').allTextContents(), ['Tentang aku', 'Aplikasi', 'Video edit', 'Animasi', 'Game'])
      for (const part of ['tentang', 'isi', 'video', 'animasi', 'game']) {
        await page.evaluate(() => scrollTo(0, 0))
        await page.click(`nav.pill a[href="#${part}"]`)
        await page.waitForFunction((id) => Math.abs(document.getElementById(id).getBoundingClientRect().top) < 40, part)
      }
      await done(page)
    }
  })

  test('an app without a demo offers its code and its trailer', async () => {
    const page = await visit()
    for (const id of ['takar', 'myruang', 'samurai']) {
      assert.deepEqual(await page.locator(`#${id} .go a`).evaluateAll((links) => links.map((a) => a.firstChild.data)), ['Putar trailer', 'Kode', ...(id === 'takar' ? ['Cerita di baliknya'] : [])])
      await page.click(`#${id} .trail`)
      await page.waitForFunction((id) => { const v = document.querySelector(`#video-${id} video`), b = v.getBoundingClientRect(); return v.currentTime > 0.2 && b.top >= 0 && b.bottom <= innerHeight }, id)
    }
    await done(page)
  })

  test('the photo offers LinkedIn, Instagram and email, with mouse and keyboard', async () => {
    const page = await visit({ viewport: { width: 320, height: 640 } })
    const links = page.locator('.name details a')
    assert.equal(await links.first().isVisible(), false)
    await page.click('.name summary')
    assert.deepEqual(await links.evaluateAll((all) => all.map((a) => a.href)), ['https://www.linkedin.com/in/mvivaldirasyid/', 'https://www.instagram.com/vivaldrasyd', 'mailto:vivaldirasyid08@gmail.com'])
    assert.ok(await links.evaluateAll((all) => all.every((a) => { const r = a.getBoundingClientRect(); return document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === a && r.height >= 44 })), 'nothing lies over the choices')
    await page.mouse.click(160, 400)
    assert.equal(await links.first().isVisible(), false)
    await page.focus('.name summary'); await page.keyboard.press('Enter')
    assert.ok(await links.first().isVisible())
    await page.keyboard.press('Escape')
    assert.equal(await links.first().isVisible(), false)
    await done(page)
  })

  test('the animations play with their sound, one video at a time', async () => {
    const page = await visit()
    const state = () => page.evaluate(() => [...document.querySelectorAll('.film video')].map((v) => [v.paused, v.muted, v.webkitAudioDecodedByteCount > 0]))
    const buttons = page.locator('.film .player button')
    await buttons.nth(0).click()
    await page.waitForFunction(() => document.querySelectorAll('.film video')[0].currentTime > 0.5)
    assert.deepEqual((await state())[0], [false, false, true])
    await buttons.last().click()
    await page.waitForFunction(() => document.querySelectorAll('.film video')[1].currentTime > 0.5)
    assert.deepEqual(await state(), [[true, false, true], [false, false, true]])
    await done(page)
  })

  test('on the narrowest phone the name and the languages share one row', async () => {
    for (const path of ['/', '/en/']) {
      const page = await visit({ viewport: { width: 320, height: 640 } }, path)
      const [name, lang, menu] = await page.evaluate(() => ['.name', '.lang', 'nav.pill'].map((s) => document.querySelector(s).getBoundingClientRect().top))
      assert.ok(Math.abs(name - lang) < 4 && menu > name + 40)
      await done(page)
    }
  })

  const STORIES = ['sepuh', 'ketuk', 'talang', 'rangkap', 'takar']
  test('every app of my own leads to its story, and the stories lead on and back', async () => {
    const page = await visit()
    assert.deepEqual(await page.locator('.apps a[href^="/cerita/"]').evaluateAll((all) => all.map((a) => a.getAttribute('href'))), STORIES.map((id) => `/cerita/${id}/`))
    await page.click('#sepuh a[href="/cerita/sepuh/"]')
    for (const id of [...STORIES.slice(1), STORIES[0]]) { await page.click('article > .go a[href^="/cerita/"]'); await page.waitForURL(`**/cerita/${id}/`) }
    await page.click('.lang a'); await page.waitForURL('**/en/story/sepuh/')
    assert.equal(await page.getAttribute('html', 'lang'), 'en')
    await page.click('article > .go a[href="/en/#isi"]'); await page.waitForSelector('.ready')
    await page.waitForFunction(() => Math.abs(document.querySelector('#isi').getBoundingClientRect().top) < 40)
    await done(page)
  })

  test('an open book leads to the story too', async () => {
    const page = await visit()
    await page.evaluate(() => document.querySelector('[data-id=talang]').click())
    await page.click('.panel a[href="/cerita/talang/"]')
    await page.waitForURL('**/cerita/talang/')
    await done(page)
  })

  for (const width of [320, 768, 1280]) test(`${width} px wide: every story fits, and all its text can be read`, async () => {
    const context = await browser.newContext({ viewport: { width, height: 800 } })
    const page = await context.newPage()
    for (const path of STORIES.flatMap((id) => [`/cerita/${id}/`, `/en/story/${id}/`])) {
      await page.goto(url + path)
      const found = await page.evaluate(() => {
        const canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
        const light = (colour) => { canvas.fillStyle = colour; canvas.fillRect(0, 0, 1, 1); return [...canvas.getImageData(0, 0, 1, 1).data].slice(0, 3).map((v) => v / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0) }
        const back = (el) => { for (; el; el = el.parentElement) { const c = getComputedStyle(el).backgroundColor; if (c !== 'rgba(0, 0, 0, 0)') return c } return '#fff' }
        const round = document.querySelector('.opening'), shape = getComputedStyle(round, '::before'), r = parseFloat(shape.width) / 2, at = round.getBoundingClientRect()
        const x = at.left + parseFloat(shape.left) + r, y = at.top + parseFloat(shape.top) + r, bad = []
        const words = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
        while (words.nextNode()) {
          const el = words.currentNode.parentElement
          if (!words.currentNode.data.trim() || el.closest('.hide, .skip')) continue
          const [a, b] = [light(getComputedStyle(el).color), light(back(el))].sort((m, n) => n - m)
          if ((a + 0.05) / (b + 0.05) < 4.5) bad.push('hard to read: ' + words.currentNode.data)
          const range = document.createRange(); range.selectNodeContents(words.currentNode)
          for (const t of range.getClientRects()) {
            if (t.right > innerWidth + 1 || t.left < -1) bad.push('sticks out: ' + words.currentNode.data)
            if (el.closest('.opening') && Math.hypot(Math.max(t.left - x, 0, x - t.right), Math.max(t.top - y, 0, y - t.bottom)) < r) bad.push('on the round shape: ' + words.currentNode.data)
          }
        }
        if (document.documentElement.scrollWidth > document.documentElement.clientWidth) bad.push('page too wide')
        return [bad, document.querySelectorAll('h1').length]
      })
      assert.deepEqual(found, [[], 1], path)
    }
    await context.close()
  })

  test('robots.txt points to a sitemap whose pages all exist', async () => {
    const text = async (path) => { const r = await fetch(url + path); assert.equal(r.status, 200, path); return r.text() }
    const site = 'https://vivaldirasyid.vercel.app'
    assert.ok((await text('/robots.txt')).includes(`Sitemap: ${site}/sitemap.xml`))
    const pages = [...(await text('/sitemap.xml')).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
    assert.equal(pages.length, 12)
    for (const page of pages) assert.ok((await text(page.slice(site.length))).includes(`<link rel="canonical" href="${page}">`), page)
  })

  test('an address with a part in it opens there', async () => {
    const page = await visit({}, '/#video')
    assert.ok(await page.evaluate(() => Math.abs(document.querySelector('#video').getBoundingClientRect().top) < 40))
    await done(page)
  })

  test('the browser Back button closes the book', async () => {
    const page = await visit()
    await page.evaluate(() => document.querySelector('[data-id=ketuk]').click())
    await page.click('#next')
    assert.equal(await title(page), 'Talang')
    await page.goBack()
    await closed(page)
    assert.ok(!page.url().includes('#'))
    await done(page)
  })

  test('filters, shuffle and pause do what they say', async () => {
    const page = await visit()
    await page.click('[data-filter=online]')
    await page.waitForTimeout(1500)
    const shown = () => page.evaluate(() => [...document.querySelectorAll('.book')].filter((b) => b.style.visibility === 'visible').map((b) => b.dataset.id))
    assert.deepEqual(await shown(), ['sepuh', 'ketuk', 'talang', 'rangkap'])
    await page.click('[data-filter=all]')
    await page.waitForTimeout(1300)
    assert.equal((await shown()).length, BOOKS.length)
    const [x1, y1] = await middle(page, 'sepuh')
    await page.click('#mini')
    await page.waitForTimeout(1600)
    const [x2, y2] = await middle(page, 'sepuh')
    assert.ok(Math.hypot(x2 - x1, y2 - y1) > 60, 'shuffled')
    // A slow test machine may have stopped the drift by itself already.
    if (await page.evaluate(() => !document.documentElement.classList.contains('still'))) await page.click('#motion')
    assert.equal(await page.getAttribute('#motion', 'aria-label'), 'Jalankan gerakan')
    await page.waitForTimeout(1500)
    const places = () => page.evaluate(() => [...document.querySelectorAll('.book')].map((b) => b.style.transform).join() + getComputedStyle(document.querySelector('.band div')).transform)
    const still = await places()
    await page.waitForTimeout(500)
    assert.equal(await places(), still)
    await done(page)
  })

  for (const [width, height] of [[320, 640], [375, 812], [768, 1024], [1280, 720], [844, 390]]) {
    test(`${width} px wide: nothing sticks out, closed or open`, async () => {
      const page = await visit({ viewport: { width, height } })
      const check = async (state) => {
        const { over, bad } = await page.evaluate(() => ({
          over: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          bad: [...document.querySelectorAll('header a, .copy :is(h1, a, button, p), .controls button, #reader :is(button, a, h2)')]
            .filter((el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true }))
            .map((el) => [el.textContent.trim() || el.id, el.getBoundingClientRect()])
            .filter(([, r]) => r.left < -1 || r.right > innerWidth + 1).map(([name]) => name),
        }))
        assert.ok(over <= 0, `${state}: ${over} px too wide`)
        assert.deepEqual(bad, [], state)
      }
      await check('shelf')
      const covered = await page.evaluate(() => {
        const text = document.querySelector('h1').getBoundingClientRect()
        return [...document.querySelectorAll('.cv img')].filter((el) => { const r = el.getBoundingClientRect(); return r.left < text.right - 24 && r.right > text.left + 24 && r.top < text.bottom - 24 && r.bottom > text.top + 24 }).length
      })
      assert.equal(covered, 0, 'books cover the headline')
      await tidy(page); await check('tidy')
      await page.evaluate(() => document.querySelector('[data-id=sepuh]').click())
      await page.waitForTimeout(1200)
      await check('open')
      await page.locator('.panel .main').scrollIntoViewIfNeeded()
      assert.ok(await page.locator('.panel .main').isVisible())
      await page.click('#close'); await closed(page); await page.waitForTimeout(900)
      await page.evaluate(() => scrollTo(0, document.body.scrollHeight)); await check('bottom')
      const touched = await page.evaluate(() => [...document.querySelectorAll('.app, .game, .contact')].flatMap((box) => {
        const round = getComputedStyle(box, '::before'), r = parseFloat(round.width) / 2, at = box.getBoundingClientRect()
        const x = at.left + parseFloat(round.left) + r, y = at.top + parseFloat(round.top) + r
        const words = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), hit = []
        while (words.nextNode()) {
          if (!words.currentNode.data.trim() || words.currentNode.parentElement.closest('.player, .hide')) continue
          const range = document.createRange(); range.selectNodeContents(words.currentNode)
          for (const t of range.getClientRects()) if (Math.hypot(Math.max(t.left - x, 0, x - t.right), Math.max(t.top - y, 0, y - t.bottom)) < r) hit.push(words.currentNode.data)
        }
        return hit
      }))
      assert.deepEqual(touched, [], 'text lies on a round shape')
      await done(page)
    })
  }

  test('phone: a tap opens, a sideways swipe throws, an upward swipe scrolls', async () => {
    const page = await visit({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
    await page.tap('[data-view=tidy]'); await page.waitForTimeout(1300)
    const [x, y] = await middle(page, 'ketuk')
    await page.touchscreen.tap(x, y)
    await page.waitForSelector('#reader:not([hidden])')
    assert.equal(await title(page), 'Ketuk')
    await page.waitForTimeout(500)
    await page.tap('#close'); await closed(page); await page.waitForTimeout(1200)
    const cdp = await page.context().newCDPSession(page)
    const swipe = async (dx, dy) => {
      const send = (type, k) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: x + dx * k, y: y + dy * k }] })
      await send('touchStart', 0)
      for (let i = 1; i <= 14; i++) { await send('touchMove', i / 14); await page.waitForTimeout(16) }
      await send('touchEnd')
    }
    await swipe(-170, 0)
    const [thrown] = await middle(page, 'ketuk')
    assert.ok(x - thrown > 60, `a sideways swipe throws the book: ${x - thrown}`)
    assert.equal(await page.evaluate(() => scrollY), 0)
    await page.waitForTimeout(2000)
    await swipe(0, -280)
    assert.ok(await page.evaluate(() => scrollY) > 150, 'an upward swipe on a book scrolls')
    assert.ok(await page.evaluate(() => document.querySelector('#reader').hidden))
    await done(page)
  })

  test('trailers wait for a press, play on the page and in the open book', async () => {
    const page = await visit()
    assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll('video')].map((v) => v.preload)), Array(8).fill('none'))
    assert.ok(await page.evaluate(() => performance.getEntriesByType('resource').every((r) => !r.name.endsWith('.mp4'))), 'no video is fetched before a press')
    await page.click('#video-ketuk .player button')
    await page.waitForFunction(() => document.querySelector('#video-ketuk video').currentTime > 0.2)
    assert.ok(await page.evaluate(() => document.querySelector('#video-ketuk video').controls))
    await page.click('#adikara .player button')
    await page.waitForFunction(() => document.querySelector('#adikara video').currentTime > 0.2 && document.querySelector('#video-ketuk video').paused)
    await page.evaluate(() => document.querySelector('#adikara video').pause())
    await page.evaluate(() => { document.querySelector('#video-ketuk video').pause(); document.querySelector('[data-id=samurai]').click() })
    await page.click('.panel .go button')
    await page.waitForFunction(() => document.querySelector('.panel video').currentTime > 0.2)
    await page.keyboard.press('Escape'); await closed(page)
    await done(page)
  })

  test('reduced motion: nothing drifts and a book opens at once', async () => {
    const page = await visit({ reducedMotion: 'reduce' })
    const places = () => page.evaluate(() => [...document.querySelectorAll('.book')].map((b) => b.style.transform).join())
    const first = await places()
    await page.waitForTimeout(600)
    assert.equal(await places(), first)
    await page.evaluate(() => document.querySelector('[data-id=talang]').click())
    await page.waitForTimeout(120)
    assert.ok(await page.evaluate(() => Number(document.querySelector('[data-id=talang] .front').style.transform.match(/rotateY\((.+)deg/)[1]) < -158 * 0.9))
    await done(page)
  })

  test('without JavaScript everything can still be read and opened', async () => {
    const page = await visit({ javaScriptEnabled: false })
    assert.equal(await page.locator('.book img').first().isVisible(), true)
    for (const id of BOOKS) assert.equal(await page.locator(`#${id} h3`).isVisible(), true, id)
    assert.equal(await page.locator('.apps a.main[href^=http]').count(), 4)
    await done(page)
  })

  test('English page: same books, same links, and a way back to Indonesian', async () => {
    const [en, id] = await Promise.all([visit({}, '/en/'), visit()])
    const links = (page) => page.evaluate(() => [...document.querySelectorAll('.apps a[href^=http]')].map((a) => a.href))
    assert.deepEqual(await links(en), await links(id))
    assert.equal(await en.getAttribute('html', 'lang'), 'en')
    await en.click('.lang a'); await en.waitForSelector('html[lang=id]')
    await done(en); await done(id)
  })
})
