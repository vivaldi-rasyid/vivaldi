import { defineConfig } from 'vite'
import { pages, render, renderStory, site } from './src/page.ts'
import type { Lang } from './src/projects.ts'

const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pages.flatMap((page) => [page.id, page.en].map((path) => `<url><loc>${site}${path}</loc><xhtml:link rel="alternate" hreflang="id" href="${site}${page.id}"/><xhtml:link rel="alternate" hreflang="en" href="${site}${page.en}"/></url>`)).join('\n')}
</urlset>
`

export default defineConfig({
  plugins: [{
    name: 'write-pages',
    // The whole text is in the HTML, so the site can be read without JavaScript.
    transformIndexHtml: {
      order: 'pre',
      handler: (html) => html
        .replace(/<!--page:(id|en)-->/, (_, lang: Lang) => render(lang))
        .replace(/<!--story:(id|en):(\w+)-->/, (_, lang: Lang, id: string) => renderStory(lang, id)),
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap() })
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n` })
    },
  }],
  build: {
    rollupOptions: { input: pages.flatMap((page) => [page.id, page.en]).map((path) => `${path.slice(1)}index.html`) },
    assetsInlineLimit: 0,
  },
})
