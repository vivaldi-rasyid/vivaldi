# Design

Who it is for: somebody who wants to know what Vivaldi makes, often on a phone, and who gives it a minute.

Energy 3. Rhythm 3. Motion 3 on the shelf, 1 below it.

## The idea

A project is a book. The first screen is a shelf without gravity. Below it, each project gets a panel in the colours of its own book, so the covers and the panels belong together.

## Order

1. **Shelf**: the six books around the headline.
2. **Moving line**: the tools. It stops while pointed at, and with the pause button.
3. **About**: one large sentence, a yellow card with the university and the avatar, a white card with the rest.
4. **Apps**: the four that can be tried are wide. The two without a demo share a row.
5. **Video edits**: the three trailers, one large and two beside it.
6. **Animations**: the one dark panel, so the two clips stand out. The channel is not named.
7. **Credit**.

No index and no footnotes: the owner found them unnecessary.

## Colour

| | Hex | Use |
| --- | --- | --- |
| Paper | `#f3f0e8` | Background. The owner chose a warm paper look |
| Page | `#fdfcf8` | Pages, cards, floating controls |
| Ink | `#17181a` | Text, main buttons, the animation panel |
| Hoodie green | `#1c6e57` | The accent, from the hoodie in the avatar. Second half of headings, focus ring |
| Yellow | `#ffc72c` | The moving line and the university card, from Ketuk's cover |

A project panel uses only that project's colours: background, text, name, round shape. They are in `src/projects.ts`, and a test checks that they can be read.

## Type

Inter Tight, one family. It is narrow, so headings can be very large and still fit. Headings below the shelf are semibold and set tight, and their second half is green to give the fact that matters.

## Shape and depth

- Panels have large corners, and each has one big circle cut off by an edge. The circle never touches text. A test checks this.
- Pictures have a white frame and lean a little, like prints on a table. Every app has its own book lying on the picture.
- Main buttons are round-ended. Second links are underlined text.
- Shadows belong to books. Nothing else has one.

## Motion

- Every book hangs on springs. It can be interrupted at any moment and always comes home.
- Opening a book brings it closer while the others rush past, so it feels like walking up to it.
- No video plays by itself. The first version of this page had running clips at the top and felt slow.
- With reduced motion nothing drifts, and books open at once.

## Rules

- A book never covers the headline, at any width.
- On a phone the books pass above and below the text. A sideways swipe throws a book, an upward swipe scrolls the page.
- Everything a book says is also in the page below it.
- Buttons name the thing they open. No sales talk.
- Unfinished projects are not announced.
