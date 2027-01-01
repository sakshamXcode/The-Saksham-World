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

## See it at work

<picture><source media="(max-width: 600px) and (prefers-reduced-motion: reduce)" srcset=".github/film-phone-still.webp"><source media="(prefers-reduced-motion: reduce)" srcset=".github/film-still.webp"><source media="(max-width: 600px)" srcset=".github/film-phone.webp"><img src=".github/film.webp" width="100%" alt="The Outsider. What: Scrolling turns the pages, and all the news is about one developer. No framework, nothing to install. Why: Most portfolios look the same, and a list of tools says little about the person who uses them. How: 1. You scroll, the newspaper plays. Every page is a scene. Scroll back, and it runs backwards. 2. Each project gets its own page. Troupe Lite is a comic strip about a crew that checks its own work. 3. Type your company into the headline. Tomorrow’s edition is not printed yet. 4. Engineers get the lid off. Every project drawn, and one request followed step by step into the code."></picture>

## Who it is for

<picture><source media="(max-width: 600px)" srcset=".github/use-phone.svg"><img src=".github/use.svg" width="100%" alt="Who it is for. A recruiter with one minute who can press “plain version” and get one page without jokes. An engineer who wants to know how each project works. Anybody who wants to type their company into a headline."></picture>

## How it works

A newspaper you scroll. No framework, nothing to install.

<picture><source media="(max-width: 600px)" srcset=".github/flow-phone.svg"><img src=".github/flow.svg" width="100%" alt="How The Outsider works: Scroll or swipe, then The press, then The scenes, then The ink, then The facts, then Add your company, then On a phone. One example, You scroll a little: 1. You scroll. The page does not simply slide up. 2. The distance becomes a number between 0 and 1 and goes to the scene on stage. 3. At 0.5 the scene is half played. Scroll back, and it runs backwards. 4. Photos are printed as ink dots by your graphics card, so they stay sharp at every size. 5. You type your company. The headline now says that it hires me. 6. On a phone the same clippings fill the whole screen, one swipe each."></picture>

<details><summary>The same steps in words, with the files that do them</summary>

1. **Scroll or swipe.** One page at a time. <sub>Reader</sub> [`press.js`](public/press.js)
2. **The press.** Turns scrolling into page turns. <sub>screen</sub> [`press.js`](public/press.js) → step 7
3. **The scenes.** A long wait on a tape, a robot marking papers. <sub>screen</sub> [`scenes.js`](public/scenes.js)
4. **The ink.** Photos printed as dots, live, with WebGL. <sub>screen</sub> [`halftone.js`](public/halftone.js)
5. **The facts.** Makes the plain version, fills in the address. <sub>data</sub> [`me.js`](public/shared/me.js) → step 3
6. **Add your company.** Straight into the headline. <sub>Reader</sub> [`scenes.js`](public/scenes.js) → step 3
7. **On a phone.** Every clipping is a full screen, one swipe each. <sub>screen</sub> [`stack.js`](public/stack.js)

</details>

<details><summary>Why it is built this way, and what happens when something goes wrong</summary>

**What was chosen, and what it costs**

- **No framework** instead of React or Next.js: a newspaper has no state to manage, and the whole script stays small enough to read in one sitting. *The price:* Everything that moves is written by hand.
- **Scenes that only know how far you scrolled** instead of animations that start and run: you can stop, go back and never miss anything. *The price:* Every scene has to look right at every point, also halfway.
- **Project facts in one file, shared with GitHub** instead of writing them again for every place: this page and the GitHub pages then tell the same story, with the same drawings. *The price:* The jokes in the newspaper are still written by hand, so a changed fact has to be looked up there too.

**When something goes wrong**

- **Your device asks for less motion.** The paper lies still and reads like an ordinary page. [`press.js`](public/press.js)
- **The graphics card cannot draw the dots.** You see the same photo as a picture that was printed before. [`halftone.js`](public/halftone.js)

**Tests.** A script walks through every page on a desktop and a phone screen and takes pictures before it goes online.

**Limits.** It is made for reading, so on a very small window some jokes are left out. It has no search.

**One request, followed step by step through the code.** [The Outsider with the lid off](https://the-saksham-world.vercel.app/how/#The-Saksham-World)

</details>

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
