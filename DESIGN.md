# Design

Who it is for: somebody who wants to know what Vivaldi makes, often on a phone, and who gives it a minute.

Energy 3. Rhythm 3. Motion 3 on the shelf, 1 below it.

## The idea

A project is a book. The first screen is a shelf without gravity. Below it, each project gets a panel in the colours of its own book, so the covers and the panels belong together.

## Order

1. **Shelf**: the seven books around the headline.
2. **Moving line**: the tools. It stops while pointed at, and with the pause button.
3. **About**: one large sentence, a yellow card with the university and the avatar, a white card with the rest, and the certificates.
4. **Apps**: the four that can be tried are wide. The two without a demo share a row.
5. **Video edits**: the four trailers, two by two. Under them a red card with the 3D trailer for the Adikara competition, its picture as large as theirs.
6. **Animations**: a small light card with two small clips, as wide as the red one. It was a large dark panel, and the owner found that too much. The channel is not named.
7. **Game**: Final Ground, a large panel in the colours of the game, with its trailer and a button to play. The last piece of work before the contact.
8. **Contact**: what I am open to and the email address, in the yellow and red of the first card.
9. **Credit**, small, because the contact above it is the last thing to remember.

Five apps also have a page with the story behind them: an opening in the colours of the book, then each heading beside its text, so it can be skimmed by the headings. One table per story, in the same colours, shows the one thing that is hard to say in a sentence. Every story ends with what is missing. No script runs there.

No index and no footnotes: the owner found them unnecessary.

## Colour

| | Hex | Use |
| --- | --- | --- |
| Paper | `#f3f0e8` | Background. The owner chose a warm paper look |
| Page | `#fdfcf8` | Pages, cards, floating controls |
| Ink | `#17181a` | Text, main buttons |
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
