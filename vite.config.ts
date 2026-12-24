import { defineConfig } from 'vite'
import { render } from './src/page.ts'

export default defineConfig({
  plugins: [{
    name: 'write-pages',
    // The whole text is in the HTML, so the site can be read without JavaScript.
    transformIndexHtml: { order: 'pre', handler: (html) => html.replace(/<!--page:(id|en)-->/, (_, lang) => render(lang)) },
  }],
  build: { rollupOptions: { input: ['index.html', 'en/index.html'] }, assetsInlineLimit: 0 },
})
