# Vivaldi Rasyid, portfolio

Seven apps as seven books floating around the headline. Pick one up, throw it, or click it to open the project. Below the shelf: who I am, every app on its own panel, the trailers I edited, a 3D trailer for the Adikara competition, two animations, and my game Final Ground.

Live at https://vivaldirasyid.vercel.app

Indonesian at `/`, English at `/en/`.

## Run it

```
npm install
npm run dev
```

It opens at http://127.0.0.1:3500.

| Command | What it does |
|---|---|
| `npm run build` | checks the types and writes the site to `dist` |
| `npm test` | tests the paths of the books, the files, the text and the colours |
| `npm run test:browser` | builds, then uses the site in the installed Chrome with mouse, keyboard and touch |
| `npm run share` | draws the pictures for shared links (`public/share`) and shrinks the pictures in the stories |
| `npm run covers` | draws the covers and app pictures again from `art` |
| `node scripts/measure.mjs` | measures size, paint times and frame times of the built site |

## How it is made

- `src/projects.ts` has the projects, their colours, the animations and the tools. Start here to add something.
- `src/page.ts` writes both pages while building, so all text is in the HTML and works without JavaScript.
- `src/stories.ts` has the stories behind five of the apps, at `/cerita/<id>/` and `/en/story/<id>/`. Every statement in them comes from the README, code or tests of that app.
- `src/certificates.ts` has the certificates. Those without a public page link to a picture in `public/certificates`, with the student and staff numbers covered.
- `vite.config.ts` writes `robots.txt` and `sitemap.xml` while building, from the same list of pages.
- `src/orbit.ts` is the movement: the ring around the headline, the lanes on a phone and the springs.
- `src/main.ts` connects dragging, throwing, opening, filtering and pausing.

The books are HTML and CSS, without a 3D library or WebGL. When the computer cannot keep up, the shine and paper edges go first, and then the floating stops. The books can still be thrown and opened.

A new project needs `public/covers/<id>.webp` and `public/shots/<id>.webp`. A trailer goes in `public/trailers` and an animation in `public/shorts`, each as `.mp4` and `.webp`. No video is downloaded before somebody presses play.

## Sources

- The panels below the shelf follow the page structure of [Kreatorlab](https://kreatorlab.id/). The code, colours, text and pictures are my own.
- The typeface is [Inter Tight](https://github.com/rsms/inter), SIL Open Font License. The covers use Archivo, Funnel Display, Outfit, Overpass and Plus Jakarta Sans, all under the same licence.
- The animations are my own, rendered in Blender.
- The trailer for Adikara is inspired by the CyberAcme intro from the game Marathon. The logos in it belong to Adikara, Prodigi and Telkom University.
- The voices, sounds and music in Final Ground and its trailer are made with ElevenLabs.
- The menu photos in the pictures and the trailer of Takar come from Wikimedia Commons. [Their names and licences](https://github.com/vivaldi-rasyid/takar/blob/main/internal/web/static/menu/CREDITS.md) are in the Takar repository.
- Samurai is based on [Cheat Clip PRO](https://github.com/galihjuansaputra/cheat-clip-pro) by Johansa Juansaputra.
