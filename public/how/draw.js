/* draw(project, {width, theme, on}) -> an SVG string: boxes, arrows and labels, for the portfolio and for GitHub.
   Works in Node (require / import default) and in a browser (window.drawFlow). Below 720 px it draws one column, like a phone.
   Every box is <g data-box="key">, every arrow <g data-edge="a-b">, so a page or a film can light up one box at a time.
   theme: 'paper' (the newspaper), 'toy' (the GitHub look) or your own object over one of them, e.g. {base:'toy', bg:'#fff'}.
   theme.text(text, size, x, y, anchor, fill, role) may return its own SVG (for letters drawn as shapes); theme.measure(text, size, role) may return a width. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.drawFlow = make(); })(typeof self !== 'undefined' ? self : this, function () {
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const THEMES = {
    paper: { ink: '#1b1714', bg: 'none', box: '#fbf6ea', sub: '#4a4038', run: '#f0e8d6', label: '#fbf6ea', r: 0, sw: 2.5, shade: 0, tagR: 0, title: [19, 16], line: [3, '4 9'],
      font: { title: '800 1px RSerif, Georgia, serif', sub: '400 1px Times2, Georgia, serif', tag: '400 1px Gothic, Impact, sans-serif', label: 'italic 600 1px Times2, Georgia, serif' }, stretch: { title: '66%' }, wide: { title: .5, sub: .45, tag: .4, label: .45 }, tagSize: 1.08,
      tags: { You: ['#1b1714', '#f0e8d6'], Screen: ['#2b56b4', '#fff'], Server: ['#d9ccb2', '#1b1714'], AI: ['#cf3420', '#fff6e2'], Data: ['#fbf6ea', '#1b1714'], Check: ['#f6c640', '#1b1714'], Later: ['#d9ccb2', '#1b1714'] } },
    toy: { ink: '#17150f', box: '#fffaf0', sub: '#4b4536', run: '#fff', label: '#fff', r: 16, sw: 4, shade: 6, tagR: 99, title: [19.5, 15], line: [3.4, '3 13'],
      font: { title: '700 1px "Space Grotesk", sans-serif', sub: '500 1px "Space Grotesk", sans-serif', tag: '700 1px Unbounded, sans-serif', label: '700 1px "Space Grotesk", sans-serif' }, stretch: {}, wide: { title: .56, sub: .54, tag: .72, label: .56 }, tagSize: .84,
      tags: { You: ['#ffd34d'], Screen: ['#9cc9ff'], Server: ['#7fe3d4'], AI: ['#ff9fc0'], Data: ['#9be28f'], Check: ['#ffb27a'], Later: ['#ddd5c3'] } } };
  let pen;
  const measurer = T => (t, size, role) => {
    if (T.measure) return T.measure(t, size, role);
    if (typeof document !== 'undefined') { pen = pen || document.createElement('canvas').getContext('2d'); pen.font = T.font[role].replace('1px', '100px'); if ('fontStretch' in pen) pen.fontStretch = T.stretch[role] === '66%' ? 'condensed' : 'normal'; const w = pen.measureText(t).width / 100; if (w) return w * size * 1.02; }
    return [...t].reduce((n, c) => n + (/[iIl.,:;’'|! ]/.test(c) ? .55 : /[mwMW@—]/.test(c) ? 1.5 : /[A-Z0-9]/.test(c) ? 1.18 : 1), 0) * T.wide[role] * size;
  };
  function draw(p, o = {}) {
    const W = Math.round(o.width || 1000), named = typeof o.theme === 'object' ? { ...THEMES[o.theme.base || 'paper'], ...o.theme } : THEMES[o.theme || 'paper'], T = { ...named }, M = measurer(T), toy = T.bg === undefined, bg = T.bg === undefined ? p.bg : T.bg, slim = W < 720, lit = new Set([].concat(o.on || []));
    const text = (t, size, x, y, anchor, fill, role) => T.text ? T.text(t, size, x, y, anchor, fill, role) : `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" fill="${fill}" style="font:${T.font[role].replace('1px', size + 'px').replace(/"/g, "'")}${T.stretch[role] ? ';font-stretch:' + T.stretch[role] : ''}">${esc(t)}</text>`;
    const wrap = (t, size, w, role) => { const L = ['']; for (const x of t.split(' ')) { const n = (L[L.length - 1] + ' ' + x).trim(); if (M(n, size, role) <= w || !L[L.length - 1]) L[L.length - 1] = n; else L.push(x); }
      if (L.length === 2) { const s = t.split(' '); let best = null; for (let i = 1; i < s.length; i++) { const a = s.slice(0, i).join(' '), b = s.slice(i).join(' '), m = Math.max(M(a, size, role), M(b, size, role)); if (m <= w && (!best || m < best[0])) best = [m, a, b]; } if (best) return [best[1], best[2]]; } return L; };
    const N = Object.fromEntries(p.nodes.map(n => [n.key, n])), pad = toy ? 15 : 13, [TS, MS] = slim ? [20, 16] : T.title, top = MS * (toy ? 1.25 : 1.3);
    const fit = (n, w) => { const t = wrap(n.t, TS, w - pad * 2, 'title'), m = n.m ? wrap(n.m, MS, w - pad * 2, 'sub') : []; return { t, m, h: t.length * TS * 1.12 + (m.length ? m.length * MS * 1.24 + 4 : 0) + top + 13 }; };
    const box = (n, x, y, w, h, f) => { const [tf, tc] = T.tags[n.kind] || T.tags.Server, tag = n.tag || n.kind, gs = MS * T.tagSize, tw = M(tag, gs, 'tag') + (toy ? 22 : 16), th = MS * (toy ? 1.72 : 1.5), r = Math.min(T.tagR, th / 2);
      let s = `<g data-box="${esc(n.key)}" class="bx${lit.has(n.key) ? ' on' : ''}"${o.button ? ` tabindex="0" role="button" aria-label="${esc(tag + ': ' + n.t + '. ' + (n.m || ''))}"` : ''}>`;
      if (T.shade) s += `<rect x="${x + T.shade}" y="${y + T.shade + 1}" width="${w}" height="${h}" rx="${T.r}" fill="${T.ink}"/>`;
      s += `<rect class="bd" x="${x}" y="${y}" width="${w}" height="${h}" rx="${T.r}" fill="${T.box}" stroke="${T.ink}" stroke-width="${T.sw}"${n.kind === 'Later' ? ' stroke-dasharray="11 8"' : ''}/>`;
      s += `<rect x="${x + (toy ? 14 : 10)}" y="${(y - th / 2).toFixed(1)}" width="${tw.toFixed(1)}" height="${th.toFixed(1)}" rx="${r.toFixed(1)}" fill="${tf}" stroke="${T.ink}" stroke-width="${toy ? 3 : 1.8}"/>` + text(tag, gs, x + (toy ? 14 : 10) + tw / 2, y + gs * (toy ? .38 : .36), 'middle', tc || T.ink, 'tag');
      let yy = y + top * .55 + (h - top * .55 - (f.h - top - 13)) / 2 + TS * .82; for (const l of f.t) { s += text(l, TS, x + pad, yy, 'start', T.ink, 'title'); yy += TS * 1.12; } yy += 4 - TS * .82 + MS * .82; for (const l of f.m) { s += text(l, MS, x + pad, yy, 'start', T.sub, 'sub'); yy += MS * 1.24; } return s + '</g>'; };
    const arrow = (e, P, free) => { const Q = P.map(q => q.slice()), [a, b] = [Q[Q.length - 2], Q[Q.length - 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, k = toy ? 1 : .78, tip = b.slice(); b[0] -= ux * 13 * k; b[1] -= uy * 13 * k;
      let d = `M${Q[0][0].toFixed(1)} ${Q[0][1].toFixed(1)}`; const R = toy ? 14 : 5; for (let i = 1; i < Q.length - 1; i++) { const A = Q[i - 1], B = Q[i], C = Q[i + 1], r = Math.min(R, (Math.abs(B[0] - A[0]) + Math.abs(B[1] - A[1])) / 2, (Math.abs(C[0] - B[0]) + Math.abs(C[1] - B[1])) / 2), to = X => { const l = Math.abs(X[0] - B[0]) + Math.abs(X[1] - B[1]) || 1; return [B[0] + (X[0] - B[0]) / l * r, B[1] + (X[1] - B[1]) / l * r]; }, u = to(A), v = to(C); d += `L${u[0].toFixed(1)} ${u[1].toFixed(1)}Q${B[0].toFixed(1)} ${B[1].toFixed(1)} ${v[0].toFixed(1)} ${v[1].toFixed(1)}`; } d += `L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
      const px = -uy * 12 * k, py = ux * 12 * k, hx = tip[0] - ux * 19 * k, hy = tip[1] - uy * 19 * k; let s = `<g data-edge="${esc(e.a + '-' + e.b)}" class="ar"><path class="ln" d="${d}" fill="none" stroke="${T.ink}" stroke-width="${toy ? 8 : 5.5}" stroke-linecap="${toy ? 'round' : 'butt'}"/><path class="r" d="${d}" fill="none" stroke="${T.run}" stroke-width="${T.line[0] - (toy ? 0 : .8)}" stroke-linecap="${toy ? 'round' : 'butt'}" stroke-dasharray="${T.line[1]}"/><path class="hd" d="M${tip[0].toFixed(1)} ${tip[1].toFixed(1)}L${(hx + px).toFixed(1)} ${(hy + py).toFixed(1)}L${(hx - px).toFixed(1)} ${(hy - py).toFixed(1)}Z" fill="${T.ink}" stroke="${T.ink}" stroke-width="2" stroke-linejoin="round"/>`;
      if (e.label) { const S = P.slice(1).map((q, i) => [P[i], q]).sort((m, n) => Math.hypot(n[0][0] - n[1][0], n[0][1] - n[1][1]) - Math.hypot(m[0][0] - m[1][0], m[0][1] - m[1][1]))[0], sz = slim ? MS * .95 : MS, w = M(e.label, sz, 'label') + 18; let cx = (S[0][0] + S[1][0]) / 2, cy = (S[0][1] + S[1][1]) / 2; if (free) [cx, cy] = free(w); cx = Math.min(W - w / 2 - 4, Math.max(w / 2 + 4, cx)); tags += `<g data-edge="${esc(e.a + '-' + e.b)}"><rect x="${(cx - w / 2).toFixed(1)}" y="${(cy - sz * .8).toFixed(1)}" width="${w.toFixed(1)}" height="${(sz * 1.6).toFixed(1)}" rx="${toy ? sz * .8 : 0}" fill="${T.label}" stroke="${T.ink}" stroke-width="${toy ? 2.6 : 1.6}"/>` + text(e.label, sz, cx, cy + sz * .33, 'middle', T.ink, 'label') + '</g>'; } return s + '</g>'; };
    let H, back = '', front = '', tags = ''; // tags: the words on the arrows, drawn last so no line crosses them
    if (!slim) {
      const MX = toy ? 28 : 4, cols = Math.max(...p.nodes.map(n => n.at[0])) + 1, rows = Math.max(...p.nodes.map(n => n.at[1])) + 1, GX = toy ? 41 : 44, BW = Math.floor((W - MX * 2 - T.shade - GX * (cols - 1)) / cols), F = Object.fromEntries(p.nodes.map(n => [n.key, fit(n, BW)])), BH = Math.ceil(Math.max(...Object.values(F).map(f => f.h))), GY = p.gap || 72, TOP = (o.head ? 104 : toy ? 40 : 18), under = p.edges.some(e => e.way === 'under'), at = Object.fromEntries(p.nodes.map(n => [n.key, [MX + n.at[0] * (BW + GX), TOP + n.at[1] * (BH + GY)]]));
      const B = toy ? 7 : 2, L = toy ? -2 : -2; H = TOP + rows * BH + (rows - 1) * GY + (under ? 62 : toy ? 34 : 8);
      for (const e of p.edges) { const [ax, ay] = at[e.a], [bx, by] = at[e.b], [ca, ra] = N[e.a].at, [cb, rb] = N[e.b].at, dx = e.dx || [0, 0], way = e.way || (ra === rb && Math.abs(ca - cb) === 1 ? 'line' : ca === cb ? 'down' : 'step'), mx = ax + BW / 2, nx = bx + BW / 2; let P;
        if (way === 'line') { const s = cb > ca ? 1 : -1; P = [[ax + (s > 0 ? BW + B : L), ay + BH / 2], [bx + (s > 0 ? -3 : BW + B + 2), by + BH / 2]]; }
        else if (way === 'down') { const s = rb > ra ? 1 : -1; P = [[mx + dx[0], ay + (s > 0 ? BH + B : L)], [nx + dx[0], by + (s > 0 ? -3 : BH + B + 3)]]; }
        else if (way === 'step') { const s = rb > ra ? 1 : -1, mid = (s > 0 ? ay + BH + B + by : by + BH + B + ay) / 2 + (e.mid || 0); P = [[mx + dx[0], ay + (s > 0 ? BH + B : L)], [mx + dx[0], mid], [nx + dx[1], mid], [nx + dx[1], by + (s > 0 ? -3 : BH + B + 3)]]; }
        else if (way === 'under') { const y = Math.max(ay, by) + BH + 34; P = [[mx + dx[0], ay + BH + B], [mx + dx[0], y], [nx + dx[1], y], [nx + dx[1], by + BH + B + 3]]; }
        else if (way === 'back') P = [[ax + L, ay + BH / 2], [nx, ay + BH / 2], [nx, by + BH + B + 3]];
        else if (way === 'under2') { const y = ay + BH + B + (GY - 7) / 2 - 6; P = [[mx - 50, ay + BH + B], [mx - 50, y], [nx, y], [nx, by + BH + B + 3]]; }
        else if (way === 'hv') P = [[ax + BW + B, ay + BH / 2], [nx + 30, ay + BH / 2], [nx + 30, by + BH + B + 3]];
        else P = [[mx, ay + BH + B], [mx, by + BH / 2], [bx - 3, by + BH / 2]];
        back += arrow(e, P); }
      for (const n of p.nodes) front += box(n, ...at[n.key], BW, BH, F[n.key]);
    } else {
      const K = p.nodes.map(n => n.key), MX = toy ? 16 : 3, jump = p.edges.filter(e => K.indexOf(e.b) !== K.indexOf(e.a) + 1), step = 18, rail = jump.length ? 20 + jump.length * step : 6, BW = W - MX - rail - T.shade, pos = {}, F = {}; let y = o.head ? 110 : toy ? 34 : 18, k = 0;
      for (const n of p.nodes) { F[n.key] = fit(n, BW); pos[n.key] = y; y += F[n.key].h + 46; } H = y - 46 + (toy ? 26 : 8);
      for (const e of p.edges) { const i = K.indexOf(e.a), j = K.indexOf(e.b), a = pos[e.a], b = pos[e.b], ha = F[e.a].h, hb = F[e.b].h;
        if (j === i + 1) back += arrow(e, [[MX + BW / 2, a + ha + 3], [MX + BW / 2, b - 3]]);
        else { const x = MX + BW + T.shade + 16 + k++ * step, ya = a + ha * (j < i ? .66 : .7), yb = b + hb * (j < i ? .4 : .3); front += arrow(e, [[MX + BW + T.shade + 1, ya], [x, ya], [x, yb], [MX + BW + T.shade + 2, yb]], w => [W - w / 2 - 4, (j < i ? a : a + ha) + (j < i ? -22 : 23)]); } }
      front = p.nodes.map(n => box(n, MX, pos[n.key], BW, F[n.key].h, F[n.key])).join('') + front;
    }
    H = Math.ceil(H); let head = ''; if (o.head) { const w = M(p.name, slim ? 24 : 20, 'tag') + 40; head = `<rect x="${slim ? 16 : 28}" y="22" width="${w.toFixed(1)}" height="42" rx="${toy ? 21 : 0}" fill="${T.ink}"/>` + text(p.name, slim ? 24 : 20, (slim ? 16 : 28) + 20, 50, 'start', '#fff', 'tag') + (slim ? '' : text(p.line, 19, 28 + w + 16, 49.5, 'start', toy ? p.fg || T.ink : T.ink, 'title')); }
    return `<svg xmlns="http://www.w3.org/2000/svg" class="flow" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="${o.button ? 'group' : 'img'}" aria-label="${esc(p.name + ': ' + p.nodes.map(n => n.t).join(', then '))}"><style>.flow .r{animation:flowrun 1.1s linear infinite}@keyframes flowrun{to{stroke-dashoffset:-${toy ? 32 : 26}}}@media(prefers-reduced-motion:reduce){.flow .r{animation:none}}</style>${bg && bg !== 'none' ? `<rect width="${W}" height="${H}" rx="${toy ? 26 : 0}" fill="${bg}"/>` : ''}${head}${back}${front}${tags}</svg>`;
  }
  draw.THEMES = THEMES; return draw;
});
