/* One source of facts for every option. Wording follows resume v15 (30 Dec 2026).
   Left out on purpose: phone number, client counts, and scores against other companies' products. */
window.ME = {
  name: 'Saksham Singh', role: 'Full stack and AI developer',
  mail: 'sakshamsingh4848@gmail.com',
  links: { github: 'https://github.com/sakshamXcode', linkedin: 'https://www.linkedin.com/in/saksham-singh-a00158272/', x: 'https://x.com/SakshamSin70723', instagram: 'https://instagram.com/mera_sakshu_sakshu' },
  jobs: [
    { t: 'Full Stack Developer, MarketsandMarkets', d: 'Jul 2026 to now', p: 'Works on GrowthIQ, an AI assistant for market intelligence.', l: [
      'Cut one slow analytics API call by 84%, from 22.6 s to 3.6 s.',
      'Trimmed the admin portal’s first script by 83%, from 1.9 MB to 333 kB, and moved a heavy report into the browser with zero mismatches.',
      'Built the AI trust layer: retrieval over 1,000+ graded sources in 50+ sub-industries, claim-level evidence tracing and LLM evals.',
      'Shipped an AI copilot, live in production, that lets people reshape a research plan by chatting. Every change can be undone.',
      'Shipped the GrowthIQ Microsoft Teams bot, live in production: weekly market briefs, M&A alerts and report status.',
      'Shipped one-click export of AI chats to PDF, Word, HTML and PowerPoint.'] },
    { t: 'Technology Intern, MarketsandMarkets', d: 'Sep 2025 to Jun 2026', p: '', l: [
      'Built an AI quality check that flags report issues slide by slide for a person to sign off. In an early validation its scores tracked manual review at r = 0.93, within 10 points on 54 of 59 checks.',
      'Prototyped a four-stage LLM pipeline for market-sizing research.',
      'Built the usage dashboard that became the foundation of the company’s admin portal.'] }],
  projects: [
    { n: 'Forge', u: 'https://github.com/sakshamXcode/forge', h: 'forge', p: 'A local AI mentor. Bring one project idea: the AI works out how many days it needs and turns it into a daily learn, build and assess programme that checks your work.' },
    { n: 'ALEX', u: 'https://github.com/sakshamXcode/alex', h: 'alex', p: 'A desktop assistant that runs on your own computer. Talk to it, watch your coding agents work, and approve what they do. Pure Python, no packages.' },
    { n: 'Troupe Lite', u: 'https://github.com/sakshamXcode/troupe-lite', h: 'troupe-lite', p: 'Makes one AI coding agent work like a small, well-run team: a plan, side workers, and evidence before anything counts as done.' },
    { n: 'trAIn', u: 'https://train-ai-coach.vercel.app', h: 'trAIn-AI-Career-Coach', p: 'An AI career coach: resumes, mock interviews and career insights. Next.js and Gemini, live on the web.' },
    { n: 'Your Goldfish', u: 'https://your-goldfish.vercel.app', h: 'your-goldfish', p: 'A shared memory for two people: save an idea or a link, both vote, and it becomes a plan. React and Supabase, live on the web.' },
    { n: 'My GitHub page', u: 'https://sakshamxcode.github.io', p: 'The projects as small scenes you can play with.' }],
  skills: { Languages: 'Python, TypeScript, JavaScript, Java, C++', 'Front end': 'React, Next.js, Redux, TanStack Query, Tailwind CSS', 'Back end': 'FastAPI, Celery, REST APIs, Redis, MongoDB, MySQL', AI: 'RAG, LLM evals, prompt engineering, MCP, Braintrust, OpenAI, Claude and Gemini APIs', Tools: 'Git, Linux, Playwright' },
  school: ['B.Tech, Information Technology, KIIT Bhubaneswar, 2022 to 2026. CGPA 9.11.', 'IBM Machine Learning Professional Certificate, Coursera, June 2025.', '300+ data structure, algorithm and SQL problems solved.']
};
(() => {
  const M = window.ME, base = document.currentScript.src.replace(/me\.js.*$/, ''), el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; };
  const css = `@font-face{font-family:PlainHG;src:url(${base}fonts/HankenGrotesk.woff2);font-weight:100 900;font-display:swap}
  #plain{border:0;padding:0;margin:auto;width:min(860px,94vw);max-height:92dvh;background:#fff;color:#17181a;font:400 17px/1.5 PlainHG,system-ui,sans-serif;letter-spacing:0;text-transform:none;text-align:left;border-radius:6px;overscroll-behavior:contain;cursor:auto}
  #plain::backdrop{background:rgba(20,20,22,.6)}#plain .in{padding:clamp(22px,5vw,56px)}
  #plain h2{font:700 clamp(30px,5vw,44px)/1.05 PlainHG;margin:0 0 6px;letter-spacing:-.02em}#plain h3{font:700 20px/1.2 PlainHG;margin:34px 0 10px;padding-top:14px;border-top:2px solid #17181a}
  #plain h4{font:650 17px/1.35 PlainHG;margin:16px 0 4px;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}#plain h4 span{font-weight:400;color:#5a5d63}
  #plain p{margin:0 0 8px;max-width:68ch}#plain ul{margin:6px 0 0;padding-left:20px;list-style:disc}#plain li{margin:5px 0;max-width:66ch}#plain a{color:#17181a;text-underline-offset:3px}
  #plain dl{display:grid;grid-template-columns:120px 1fr;gap:6px 16px;margin:0}#plain dt{color:#5a5d63}#plain dd{margin:0}#plain .links{display:flex;flex-wrap:wrap;gap:6px 18px}
  #plain .top{position:sticky;top:0;display:flex;justify-content:flex-end;gap:8px;padding:12px;background:#fff;z-index:2}#plain button{font:600 15px PlainHG;padding:9px 16px;border:1.5px solid #17181a;background:#fff;color:#17181a;border-radius:4px;cursor:pointer}#plain button:hover{background:#17181a;color:#fff}
  @media(max-width:640px){#plain dl{grid-template-columns:1fr;gap:0}#plain dt{margin-top:8px}}
  @page{size:A4;margin:13mm 15mm}
  @media print{html.paper,html.paper body{display:block!important;position:static!important;height:auto!important;min-height:0!important;margin:0!important;padding:0!important;overflow:visible!important;background:#fff!important;perspective:none!important}html.paper body>*:not(#plain){display:none!important}html.paper body::before,html.paper body::after{display:none!important}
  .paper #plain{display:block;position:static;width:auto;max-height:none;margin:0;overflow:visible;border-radius:0;font-size:9.7pt;line-height:1.36}.paper #plain .in{padding:0}.paper #plain p,.paper #plain li{max-width:none}.paper #plain p{margin-bottom:3pt}.paper #plain li{margin:2pt 0}.paper #plain h2{font-size:22pt;margin-bottom:2pt}.paper #plain h3{font-size:12pt;margin:11pt 0 5pt;padding-top:6pt;border-top-width:1.5px;break-after:avoid}.paper #plain h4{font-size:10.4pt;margin:7pt 0 2pt;break-after:avoid}.paper #plain dl{gap:2pt 14pt}}`;
  document.head.append(el(`<style>${css}</style>`));
  const how = document.getElementById('toc') || /\/how\//.test(location.pathname) ? '' : 'how/'; // the technical supplement lies next to the paper
  const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
  const d = el(`<dialog id="plain" aria-label="Plain version"><div class="top"><button data-p>Print or save as PDF</button><button data-c>Close</button></div><div class="in"><h2>${M.name}</h2><p>${M.role}. KIIT class of 2026.</p>
  <p class="links">${a('mailto:' + M.mail, M.mail)}${a(M.links.linkedin, 'LinkedIn')}${a(M.links.github, 'GitHub')}${a(M.links.x, 'X')}</p>
  <h3>Work</h3>${M.jobs.map(j => `<h4>${j.t}<span>${j.d}</span></h4>${j.p ? `<p>${j.p}</p>` : ''}<ul>${j.l.map(x => `<li>${x}</li>`).join('')}</ul>`).join('')}
  <h3>Projects</h3>${M.projects.map(p => `<p><strong>${a(p.u, p.n)}</strong>: ${p.p}${p.h ? ` <a href="${how}#${p.h}">How it works</a>` : ''}</p>`).join('')}
  <h3>Skills</h3><dl>${Object.entries(M.skills).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl><h3>Education</h3><ul>${M.school.map(x => `<li>${x}</li>`).join('')}</ul></div></dialog>`);
  window.openPlain = () => { if (!d.isConnected) document.body.append(d); if (!d.open) d.showModal(); d.scrollTop = 0; };
  d.addEventListener('click', e => { if (e.target === d || e.target.dataset.c !== undefined) d.close(); if (e.target.dataset.p !== undefined) print(); });
  // an open <dialog> prints badly (it starts above the page), so for print it is swapped for an ordinary block
  let sheet; addEventListener('beforeprint', () => { if (!d.open || sheet) return; sheet = document.createElement('div'); sheet.id = 'plain'; sheet.append(d.querySelector('.in').cloneNode(true)); d.close(); d.remove(); document.body.append(sheet); document.documentElement.classList.add('paper'); });
  addEventListener('afterprint', () => { if (!sheet) return; sheet.remove(); sheet = null; document.documentElement.classList.remove('paper'); openPlain(); });
  addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-plain]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openPlain(); }));
  });
})();
