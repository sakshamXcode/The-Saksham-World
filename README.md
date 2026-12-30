<img src=".github/banner.webp" alt="The Saksham World: a portfolio with a robot guide" width="100%">

# The Saksham World

**A portfolio you can talk to.** A small robot called ALEX shows visitors around and answers their questions about my work, so nobody has to dig through a resume.

**[Visit it](https://the-saksham-world.vercel.app)**

## What it does

- **Ask ALEX anything.** The chat answers questions about my projects and experience with Google Gemini.
- **A guide with moods.** ALEX wakes up with the page, gets sleepy late at night and reacts when you touch him. He can also give you a tour.
- **Fresh wallpapers.** An image model paints new backgrounds every day, and a stored one steps in if that fails.
- **Make it yours.** Light or dark, and any accent colour you like.
- **Write to me** from the page. The message goes straight to my inbox.

## How it works

A robot answers for me. The key never leaves the server.

<a href=".github/flow.svg"><picture><source media="(max-width: 600px)" srcset=".github/flow-phone.svg"><img src=".github/flow.svg" width="100%" alt="How The Saksham World works: Ask the robot, then The page, then A small guard, then Gemini, then New wallpaper, then Or write to me"></picture></a>

<details><summary>The same steps in words, with the files that do them</summary>

1. **Ask the robot.** Anything about my work. <sub>Visitor</sub> [`AIChatBot.tsx`](src/components/features/AIChatBot.tsx) → step 6
2. **The page.** React, holds no key. <sub>screen</sub> [`geminiService.ts`](src/services/geminiService.ts)
3. **A small guard.** This site only, 12 questions a minute. <sub>server</sub> [`chat.js`](api/chat.js)
4. **Gemini.** Knows my resume, answers word by word. <sub>AI</sub> [`_gemini.js`](api/_gemini.js) → step 2 (the answer)
5. **New wallpaper.** One a day, shared by all visitors. <sub>server</sub> [`wallpaper.js`](api/wallpaper.js) → step 4
6. **Or write to me.** EmailJS, straight to my inbox. <sub>screen</sub> [`Contact.tsx`](src/components/sections/Contact.tsx)

</details>

## How it is built

React 19, TypeScript, Vite and Tailwind CSS. Gemini for the chat and the wallpapers, EmailJS for messages, Recharts for the skill chart.

## Run it on your computer

```bash
git clone https://github.com/sakshamXcode/The-Saksham-World.git
cd The-Saksham-World
npm install
npm run dev
```

It works without keys, only the chat, the fresh wallpapers and the mail form stay off. To turn them on, copy `.env.example` to `.env` and fill it in.

## Where the key lives

The page never gets the Gemini key. It asks two small server functions, [`api/chat.js`](api/chat.js) and [`api/wallpaper.js`](api/wallpaper.js), and only those talk to Gemini. They accept requests from this website only, limit how much one visitor can ask, and make each wallpaper once a day for everybody. Online, set `GEMINI_API_KEY` in the Vercel project settings.

---

More of my projects, and a small toy version of me that dances: **[sakshamxcode.github.io](https://sakshamxcode.github.io)**
