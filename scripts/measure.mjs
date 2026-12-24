// First visit on the built site: size, paint times on a slowed-down phone, and how evenly the books float.
import { chromium } from 'playwright-core'
import { preview } from 'vite'

const server = await preview({ preview: { port: 3520, strictPort: true, host: '127.0.0.1' }, logLevel: 'error' })
const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] })
const run = async (name, viewport, cpu, net) => {
  const page = await (await browser.newContext({ viewport, deviceScaleFactor: viewport.width < 500 ? 3 : 1 })).newPage()
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Network.enable')
  if (net) await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 75e4 / 8 })
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu })
  let bytes = 0, files = 0, clips = 0
  const media = new Set()
  cdp.on('Network.requestWillBeSent', (e) => { if (e.type === 'Media') media.add(e.requestId) })
  cdp.on('Network.dataReceived', (e) => { if (media.has(e.requestId)) clips += e.encodedDataLength })
  cdp.on('Network.loadingFinished', (e) => { if (!media.has(e.requestId)) { bytes += e.encodedDataLength; files++ } })
  await page.addInitScript(() => {
    window.seen = { lcp: 0, cls: 0 }
    new PerformanceObserver((l) => { for (const e of l.getEntries()) seen.lcp = e.startTime }).observe({ type: 'largest-contentful-paint', buffered: true })
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) seen.cls += e.value }).observe({ type: 'layout-shift', buffered: true })
  })
  await page.goto('http://127.0.0.1:3520/'); await page.waitForTimeout(4000)
  const paint = await page.evaluate(() => seen)
  const frames = await page.evaluate(() => new Promise((done) => { const t = []; const f = (n) => { t.push(n); t.length < 181 ? requestAnimationFrame(f) : done(t.slice(1).map((v, i) => v - t[i]).sort((a, b) => a - b)) }; requestAnimationFrame(f) }))
  console.log(name, { files, pageKB: Math.round(bytes / 1024), clipsKB: Math.round(clips / 1024), largestPaintMs: Math.round(paint.lcp), layoutShift: +paint.cls.toFixed(4), frameMs: { middle: +frames[90].toFixed(1), slowest5percent: +frames[171].toFixed(1) } })
  await page.context().close()
}
await run('desktop', { width: 1440, height: 860 }, 1, false)
await run('slow phone', { width: 390, height: 844 }, 4, true)
await browser.close(); await server.close()
