<a href="https://the-saksham-world.vercel.app"><img src=".github/front-page.jpg" alt="Front page of The Outsider. The headline says: Saksham Singh kills 19 seconds" width="100%"></a>

# The Outsider

**My portfolio, printed as a newspaper.** The headlines stretch, the pages tear, and the news is all about one developer.

**[Read today's edition](https://the-saksham-world.vercel.app)** · **[How each project works, for engineers](https://the-saksham-world.vercel.app/how/)**

## What is inside

- **The front page.** How one slow API call went from 22.6 seconds to 3.6.
- **The 19 seconds.** Scroll through the wait that nobody has to sit through any more.
- **Career.** From intern to full stack developer, one sheet at a time.
- **Inventions.** Forge, ALEX and Troupe Lite. The radio in the ALEX advert talks if you press it.
- **The technical supplement.** For every project: why it exists, a drawing of how it works, one request followed step by step, what I decided and what that cost, and what it cannot do. Every step links to the code.
- **The back page.** A crossword you can really solve.
- **Tomorrow's paper.** Type your company's name into the headline and it writes me an email.
- **In a hurry?** The plain version is one page with no jokes, and it prints on one sheet of A4.

## How it is built

Plain HTML, CSS and JavaScript. No framework, no build step, nothing to install.

| File | What it does |
| --- | --- |
| [`press.js`](public/press.js) | Turns scrolling into page turns, stretches the headlines and tears the paper |
| [`moves.js`](public/moves.js) | The ways one page hands over to the next: ink dots, a closing circle, a spin, a flight over the press hall |
| [`stack.js`](public/stack.js) | The phone edition: every clipping becomes a full screen that flips, flies or opens into the next |
| [`scenes.js`](public/scenes.js) | The big scroll scenes |
| [`halftone.js`](public/halftone.js) | Prints my photos as ink dots, live, with WebGL |
| [`paper.js`](public/paper.js) | The radio, the crossword and the other small things you can touch |
| [`me.js`](public/shared/me.js) | The facts, and the plain version made from them |
| [`how/`](public/how) | The technical supplement: [`projects.json`](public/how/projects.json) holds the facts, [`draw.js`](public/how/draw.js) makes the drawings from them |

If your device asks for less motion, the paper lies still and reads like an ordinary page.

## Run it on your computer

```bash
git clone https://github.com/sakshamXcode/The-Saksham-World.git
cd The-Saksham-World
npx serve public
```

## The previous edition

Until December 2026 this address showed a React site with ALEX, a small robot who answered questions. Its code is kept under the tag [`old-site`](https://github.com/sakshamXcode/The-Saksham-World/tree/old-site).

---

The typefaces come from Google Fonts under the SIL Open Font License. More of my projects: **[sakshamxcode.github.io](https://sakshamxcode.github.io)**
