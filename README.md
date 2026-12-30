<img src=".github/banner.webp" alt="The Saksham World: a portfolio with a robot guide" width="100%">

# The Saksham World

**A portfolio you can talk to.** A small robot called ALEX shows visitors around and answers their questions about my work, so nobody has to dig through a resume.

**[Visit it](https://the-saksham-world.vercel.app)**

## What it does

- **Ask ALEX anything.** The chat answers questions about my projects and experience with Google Gemini.
- **A guide with moods.** ALEX wakes up with the page, gets sleepy late at night and reacts when you touch him. He can also give you a tour.
- **New wallpaper on each visit.** The page asks an image model for a fresh background, and uses a stored one if that fails.
- **Make it yours.** Light or dark, and any accent colour you like.
- **Write to me** from the page. The message goes straight to my inbox.

## How it is built

React 19, TypeScript, Vite and Tailwind CSS. Gemini for the chat and the wallpapers, EmailJS for messages, Recharts for the skill chart.

## Run it on your computer

```bash
git clone https://github.com/sakshamXcode/The-Saksham-World.git
cd The-Saksham-World
npm install
npm run dev
```

It works without keys, only the chat, the wallpapers and the mail form stay off. To turn them on, add a `.env` file:

```env
VITE_GEMINI_API_KEY=
VITE_APP_EMAILJS_SERVICE_ID=
VITE_APP_EMAILJS_TEMPLATE_ID=
VITE_APP_EMAILJS_PUBLIC_KEY=
```

> Everything that starts with `VITE_` ends up in the visitor's browser. If you put your own copy online, limit the Gemini key to your website address in the Google Cloud console.

---

More of my projects, and a small toy version of me that dances: **[sakshamxcode.github.io](https://sakshamxcode.github.io)**
