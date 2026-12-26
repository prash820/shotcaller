// Line stage: a dark stage of thin line drawings, serif keywords, charts and framed pictures, each arriving on its
// word, with the speaker either below the stage for the whole film ('split') or filling the frame on face scenes
// ('full'). Nothing here keeps state between frames: setTime(t) draws second t from the data in beats.js.
import { FILM, SCENES, CAPS } from './beats.js';
import { ICONS } from './icons.js';

const W = 1080, H = 1920, GOLD = '#E9C46A', INK = '#F2EFE6', DIM = '#7F8A86', FAINT = '#2A3331', BG = '#060A09', ACCENT = '#6FD8C8';
const LAYOUTS = {
  full: { safe: [90, 250, 990, 1230], capY: 1440, capPx: 54, band: null, glowY: '42%' },
  split: { safe: [70, 150, 1010, 990], capY: 1076, capPx: 46, band: [1130, 1920], glowY: '30%' },
};
const L = LAYOUTS[FILM.layout] || LAYOUTS.split;
const FADE = 0.2, LEAD = 0.12, FILL_W = 0.92, FILL_H = 0.84, FILL_MAX = 1.8, FACE_TOP_H = 0.3;
const SIZES = { icon: [100, 100], row: [700, 120], counter: [620, 300], bars: [760, 520], curve: [760, 500], timeline: [860, 260], donut: [420, 480] };

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const out3 = u => 1 - Math.pow(1 - clamp(u), 3);
const inOut = u => { u = clamp(u); return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const capPx = w => clamp(w * 0.12, 26, 40);
const fmt = (v, e, dec) => (e.prefix || '') + v.toLocaleString((e.prefix || '').trim() === '₹' ? 'en-IN' : 'en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (e.suffix || '');
const decimals = vals => Math.min(2, Math.max(0, ...vals.map(v => (String(+v.toFixed(2)).split('.')[1] || '').length)));

// ---------------------------------------------------------------- geometry

function boxOf(e, natural) {
  const [x0, y0, x1, y1] = L.safe;
  let w = e.w, h, size = 0, auto = false;
  if (e.kind === 'photo' || e.kind === 'drawing') {
    const [nw, nh] = natural.get(e.src) || [4, 3];
    w = Math.min(w, x1 - x0); h = e.round ? w : w * nh / nw;
    if (h > (y1 - y0) * 0.92) { w *= (y1 - y0) * 0.92 / h; h = (y1 - y0) * 0.92; }
  } else if (e.kind === 'word') {
    const n = Math.max(String(e.text || '').trim().length, 1);
    size = Math.round(clamp(w / (0.42 * n + 0.3), 110, 300)); w = size * (0.42 * n + 0.3); h = size; auto = true;
  } else if (e.kind === 'label') {
    const n = Math.max(String(e.text || '').trim().length, 1);
    size = Math.round(clamp(w / (0.82 * n + 1), 28, 56)); w = size * (0.82 * n + 1); h = size * 1.5; auto = true;
  } else {
    const [nw, nh] = SIZES[e.kind] || [100, 100];
    w = Math.min(w, x1 - x0); h = w * nh / nw + (e.kind === 'icon' && e.text ? capPx(w) * 1.9 : 0);
  }
  const hx = Math.min(w, x1 - x0) / 2, hy = Math.min(h, y1 - y0) / 2;
  return { x: clamp(e.x, x0 + hx, x1 - hx), y: clamp(e.y, y0 + hy, y1 - hy), w, h, size, auto };
}

// Scale a scene's elements together so they fill the stage, and centre them in it. When the speaker fills the
// frame (`overFace`), the group stays small and sits at the top of the stage, clear of their face.
function fit(els, natural, overFace) {
  const [x0, y0, x1, y1] = L.safe, solid = els.filter(e => e.kind !== 'link');
  if (!solid.length) return els;
  const bs = solid.map(e => boxOf(e, natural));
  const ux0 = Math.min(...bs.map(b => b.x - b.w / 2)), ux1 = Math.max(...bs.map(b => b.x + b.w / 2));
  const uy0 = Math.min(...bs.map(b => b.y - b.h / 2)), uy1 = Math.max(...bs.map(b => b.y + b.h / 2));
  let k = Math.min(FILL_MAX, FILL_W * (x1 - x0) / Math.max(ux1 - ux0, 1), FILL_H * (y1 - y0) / Math.max(uy1 - uy0, 1));
  if (overFace) k = Math.min(k, 1, FACE_TOP_H * (y1 - y0) / Math.max(uy1 - uy0, 1));
  else if (k >= 0.97 && k <= 1.05) return els;
  const cx = (ux0 + ux1) / 2, cy = (uy0 + uy1) / 2, sx = (x0 + x1) / 2, sy = overFace ? y0 + (uy1 - uy0) * k / 2 : (y0 + y1) / 2;
  // A word or label is sized from its text, so over a face it shrinks from the size it is drawn at, not from `w`.
  const drawn = new Map(solid.map((e, i) => [e, overFace && bs[i].auto ? bs[i].w : e.w]));
  return els.map(e => e.kind === 'link' ? e : {
    ...e, x: sx + (e.x - cx) * k, y: sy + (e.y - cy) * k, w: Math.min(900, drawn.get(e) * k),
    acts: (e.acts || []).map(a => a.do === 'move' ? { ...a, x: sx + (a.x - cx) * k, y: sy + (a.y - cy) * k } : a),
  });
}

// ---------------------------------------------------------------- drawing

const tint = (e, hi) => (e.gold || hi) ? GOLD : INK;
const shapes = name => (ICONS[name] || ICONS.circle).replace(/\/>/g, ' pathLength="1" class="dr"/>');
const text = (x, y, s, size, fill, anchor = 'middle', cls = '', id = '') =>
  `<text ${id ? `data-k="${id}" ` : ''}x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" class="${cls}">${esc(s)}</text>`;

function chartSvg(e) {
  const [nw, nh] = SIZES[e.kind], g = [], vals = e.values || [], labels = e.labels || [];
  const dec = decimals(e.kind === 'counter' ? [e.from, e.to] : e.kind === 'donut' ? [e.value] : vals);
  if (e.kind === 'counter') {
    g.push(text(nw / 2, 190, '', 210, INK, 'middle', 'num', 'n'));
    if (e.text) g.push(text(nw / 2, 268, e.text.toUpperCase(), 30, DIM, 'middle', 'sp'));
  } else if (e.kind === 'bars') {
    const top = 70, base = 440, n = vals.length, mx = Math.max(...vals) || 1, slot = (nw - 80) / n, bw = Math.min(110, slot * 0.56);
    const hi = e.highlight ?? n - 1;
    g.push(`<line x1="30" y1="${base}" x2="${nw - 30}" y2="${base}" stroke="${DIM}" stroke-width="1.6"/>`);
    vals.forEach((v, i) => {
      const x = 40 + slot * i + (slot - bw) / 2, h = Math.max(6, (base - top - 50) * v / mx), col = i === hi ? GOLD : INK;   // the axis starts at zero
      g.push(`<rect data-k="b${i}" data-h="${h.toFixed(1)}" x="${x.toFixed(1)}" y="${base}" width="${bw.toFixed(1)}" height="0" fill="${col}" fill-opacity="${i === hi ? 0.95 : 0.28}" stroke="${col}" stroke-width="1.6"/>`);
      g.push(text(x + bw / 2, base - h - 16, fmt(v, e, dec), 34, col, 'middle', '', `v${i}`));
      if (labels[i]) g.push(text(x + bw / 2, base + 42, labels[i].toUpperCase(), 24, DIM, 'middle', 'sp'));
    });
    if (e.title) g.push(text(40, 34, e.title.toUpperCase(), 26, DIM, 'start', 'sp'));
  } else if (e.kind === 'curve') {
    const left = 50, right = nw - 70, top = 70, base = 420, lo = Math.min(...vals), span = (Math.max(...vals) - lo) || 1;
    const pts = vals.map((v, i) => [left + (right - left) * i / (vals.length - 1), base - (base - top - 30) * (v - lo) / span]);
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) { const m = (pts[i - 1][0] + pts[i][0]) / 2; d += ` C${m.toFixed(1)} ${pts[i - 1][1].toFixed(1)} ${m.toFixed(1)} ${pts[i][1].toFixed(1)} ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}`; }
    const [ex, ey] = pts[pts.length - 1];
    g.push(`<path d="M${left} ${top - 20} V${base} H${right + 30}" fill="none" stroke="${DIM}" stroke-width="1.6"/>`);
    g.push(`<path data-k="ln" d="${d}" pathLength="1" stroke-dasharray="1" fill="none" stroke="${GOLD}" stroke-width="4" stroke-linecap="round"/>`);
    g.push(`<circle data-k="dot" cx="${ex.toFixed(1)}" cy="${ey.toFixed(1)}" r="0" fill="${GOLD}"/>`);
    g.push(text(ex - 6, ey - 26, fmt(vals[vals.length - 1], e, dec), 40, INK, 'end', '', 'val'));
    labels.slice(0, pts.length).forEach((lab, i) => g.push(text(pts[i][0], base + 40, lab.toUpperCase(), 22, DIM, 'middle', 'sp')));
    if (e.title) g.push(text(left, 34, e.title.toUpperCase(), 26, DIM, 'start', 'sp'));
  } else if (e.kind === 'timeline') {
    const n = labels.length, hi = e.highlight ?? n - 1, y = 120, left = 70, right = nw - 70;
    g.push(`<path data-k="ln" d="M${left} ${y} H${right}" pathLength="1" stroke-dasharray="1" fill="none" stroke="${DIM}" stroke-width="1.8"/>`);
    labels.forEach((lab, i) => {
      const x = left + (right - left) * (n > 1 ? i / (n - 1) : 0.5), col = i === hi ? GOLD : INK, [head, ...rest] = lab.split(':'), tail = rest.join(':').trim();
      g.push(`<g data-k="m${i}"><circle cx="${x.toFixed(1)}" cy="${y}" r="11" fill="${BG}" stroke="${col}" stroke-width="2.4"/>` + text(x, y - 36, head.trim().toUpperCase(), 26, DIM, 'middle', 'sp') + (tail ? text(x, y + 64, tail, 40, col) : '') + '</g>');
    });
  } else if (e.kind === 'donut') {
    g.push(`<circle cx="210" cy="200" r="150" fill="none" stroke="${FAINT}" stroke-width="10"/>`);
    g.push(`<circle data-k="arc" cx="210" cy="200" r="150" fill="none" stroke="${GOLD}" stroke-width="10" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100" stroke-linecap="round" transform="rotate(-90 210 200)"/>`);
    g.push(text(210, 232, '', 96, INK, 'middle', 'num', 'n'));
    if (e.text) g.push(text(210, 430, e.text.toUpperCase(), 26, DIM, 'middle', 'sp'));
  }
  return `<svg width="100%" height="100%" viewBox="0 0 ${nw} ${nh}">${g.join('')}</svg>`;
}

function elementNode(e, b) {
  const n = document.createElement('div');
  n.className = 'el ' + e.kind;
  if (b.auto) {
    Object.assign(n.style, { left: b.x + 'px', top: b.y + 'px', fontSize: b.size + 'px', color: tint(e), zIndex: e.kind === 'word' ? 30 : 12 });
    n.textContent = e.text;
    return n;
  }
  Object.assign(n.style, { left: (b.x - b.w / 2) + 'px', top: (b.y - b.h / 2) + 'px', width: b.w + 'px', height: b.h + 'px', zIndex: 12 });
  if (e.kind === 'photo') { n.style.borderRadius = e.round ? '50%' : '22px'; n.innerHTML = `<img src="${esc(e.src)}">`; }
  else if (e.kind === 'drawing') n.innerHTML = `<img src="${esc(e.src)}">`;
  else if (e.kind === 'icon') {
    n.innerHTML = `<svg width="${b.w}" height="${b.w}" viewBox="0 0 100 100" style="color:${tint(e)}">${shapes(e.icon)}</svg>`
      + (e.text ? `<div class="cap" style="font-size:${capPx(b.w)}px">${esc(e.text)}</div>` : '');
  } else if (e.kind === 'row') {
    const c = e.count || 3, cell = Math.min(b.w / c, b.h), gap = c > 1 ? (b.w - cell * c) / (c - 1) : 0;
    n.innerHTML = `<svg width="${b.w}" height="${b.h}">` + Array.from({ length: c }, (_, i) =>
      `<g data-i="${i}" transform="translate(${(i * (cell + gap)).toFixed(1)},${((b.h - cell) / 2).toFixed(1)}) scale(${(cell / 100).toFixed(4)})" style="color:${e.highlight === i ? GOLD : INK}">${shapes(e.icon)}</g>`).join('') + '</svg>';
  } else n.innerHTML = chartSvg(e);
  return n;
}

function linkNode(e, boxes) {
  const a = boxes[e.from], b = boxes[e.to];
  if (!a || !b) return null;
  let d, x1, y1;
  if (Math.abs(b.x - a.x) >= Math.abs(b.y - a.y)) {
    const s = b.x > a.x ? 1 : -1, x0 = a.x + s * (a.w / 2 + 14); x1 = b.x - s * (b.w / 2 + 14); y1 = b.y;
    d = `M${x0} ${a.y} C${(x0 + x1) / 2} ${a.y} ${(x0 + x1) / 2} ${y1} ${x1} ${y1}`;
  } else {
    const s = b.y > a.y ? 1 : -1, y0 = a.y + s * (a.h / 2 + 14); y1 = b.y - s * (b.h / 2 + 14); x1 = b.x;
    d = `M${a.x} ${y0} C${a.x} ${(y0 + y1) / 2} ${x1} ${(y0 + y1) / 2} ${x1} ${y1}`;
  }
  const n = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  n.setAttribute('class', 'el link'); n.setAttribute('width', W); n.setAttribute('height', H);
  Object.assign(n.style, { left: 0, top: 0, zIndex: 11, color: tint(e) });
  n.innerHTML = `<path d="${d}" pathLength="1" class="dr"/><circle data-k="end" cx="${x1}" cy="${y1}" r="0" fill="currentColor"/>`;
  return n;
}

// ---------------------------------------------------------------- build

const SLIDE = { up: [0, 90], down: [0, -90], left: [110, 0], right: [-110, 0] };
const stage = document.getElementById('stage'), cap = document.getElementById('cap'), end = document.getElementById('end');
const videos = [];   // [video, start in the film]
let scenes = [];

function loadSizes() {
  const srcs = [...new Set(SCENES.flatMap(s => s.els).filter(e => e.src).map(e => e.src))];
  return Promise.all(srcs.map(src => new Promise(done => {
    const im = new Image();
    im.onload = () => done([src, [im.naturalWidth, im.naturalHeight]]);
    im.onerror = () => done([src, [4, 3]]);
    im.src = src;
  }))).then(pairs => new Map(pairs));
}

function addVideo(parent, start) {
  const v = document.createElement('video');
  v.src = FILM.speaker; v.muted = true; v.playsInline = true; v.preload = 'auto';
  parent.appendChild(v);
  videos.push([v, start]);
  return v;
}

function build(natural) {
  document.getElementById('glow').style.background = `radial-gradient(ellipse 70% 38% at 50% ${L.glowY}, #0E2B27 0%, rgba(0,0,0,0) 100%)`;
  scenes = SCENES.map((s, i) => {
    const node = document.createElement('div');
    node.className = 'scene'; node.style.zIndex = i + 1;
    const a = i ? Math.max(0, s.at - LEAD) : 0, next = SCENES[i + 1], out = next ? Math.max(a + 0.1, next.at - LEAD) : FILM.end + 1;
    let faceV = null;
    if (L === LAYOUTS.full && s.face && FILM.speaker) {
      const f = document.createElement('div'); f.className = 'face'; node.appendChild(f);
      faceV = addVideo(f, 0);
    }
    const els = fit(s.els, natural, L === LAYOUTS.full && s.face), boxes = {};
    els.forEach(e => { if (e.kind !== 'link') boxes[e.id] = boxOf(e, natural); });
    const items = els.map(e => {
      const n = e.kind === 'link' ? linkNode(e, boxes) : elementNode(e, boxes[e.id]);
      if (!n) return null;
      node.appendChild(n);
      const q = k => n.querySelector(`[data-k="${k}"]`);
      // Frame 0 is a finished hook: whatever the first scene opens with is already in place when the film starts.
      return { e, n, b: boxes[e.id], q, at: i === 0 && e.at <= 0.2 ? -1 : Math.max(a, e.at - 0.05), dr: [...n.querySelectorAll('.dr')], rows: [...n.querySelectorAll('g[data-i]')].map(g => [...g.querySelectorAll('.dr')]) };
    }).filter(Boolean);
    stage.appendChild(node);
    return { node, a, out, visEnd: next ? out + FADE : FILM.end, items, faceV };
  });
  if (L.band) {
    const [top, bottom] = L.band;
    document.getElementById('seam').innerHTML = `<path d="M-40 ${top + 60} Q540 ${top - 40} 1120 ${top + 60}" fill="none" stroke="${ACCENT}" stroke-opacity=".28" stroke-width="1.6"/>`;
    const spk = document.getElementById('spk');
    Object.assign(spk.style, { top: top + 'px', height: (bottom - top) + 'px' });
    if (FILM.speaker) addVideo(spk, 0).style.top = -(FILM.speakerY ?? 400) + 'px';
    spk.insertAdjacentHTML('beforeend', '<div class="side"></div><div class="top"></div>');
  }
  cap.style.top = L.capY + 'px'; cap.style.fontSize = L.capPx + 'px';
  end.style.top = (L.band ? L.safe[3] - 260 : 1560) + 'px';
  if (FILM.brand) end.innerHTML = `<b>${esc(FILM.brand)}</b><p>${esc(FILM.sources || '')}</p>`;
}

// ---------------------------------------------------------------- one frame

function drawChart(it, u, room) {
  const { e, q } = it, span = clamp(room * 0.6, 0.3, 1.2), k = clamp(u / span);
  if (e.kind === 'counter' || e.kind === 'donut') {
    const from = e.kind === 'counter' ? (e.from ?? 0) : 0, to = e.kind === 'counter' ? e.to : e.value, dec = decimals([from, to]);
    q('n').textContent = fmt(+(from + (to - from) * out3(k)).toFixed(dec), e.kind === 'donut' ? { suffix: '%' } : e, dec);
    if (e.kind === 'donut') q('arc').setAttribute('stroke-dashoffset', 100 - e.value * out3(k));
  } else if (e.kind === 'bars') {
    const n = e.values.length, step = span / n;
    for (let i = 0; i < n; i++) {
      const r = q('b' + i), h = +r.dataset.h * out3((u - step * i) / Math.max(0.18, step * 1.2));
      r.setAttribute('height', h); r.setAttribute('y', 440 - h);
      q('v' + i).setAttribute('opacity', clamp((u - step * i - step * 0.6) / 0.15));
    }
  } else if (e.kind === 'curve') {
    q('ln').setAttribute('stroke-dashoffset', 1 - inOut(k));
    q('dot').setAttribute('r', 9 * out3((u - span) / 0.2));
    q('val').setAttribute('opacity', clamp((u - span) / 0.2));
  } else if (e.kind === 'timeline') {
    q('ln').setAttribute('stroke-dashoffset', 1 - inOut(k));
    (e.labels || []).forEach((_, i, all) => {
      const m = clamp((u - span * (all.length > 1 ? i / (all.length - 1) : 0)) / 0.22);
      q('m' + i).setAttribute('opacity', m); q('m' + i).setAttribute('transform', `translate(0 ${14 * (1 - out3(m))})`);
    });
  }
}

function drawItem(it, t, sceneEnd) {
  const { e, n, b } = it, u = t - it.at, room = Math.max(0.15, sceneEnd - it.at);
  if (u < 0) { n.style.opacity = 0; return; }
  if (e.kind === 'link') {
    const d = Math.min(0.5, room * 0.6);
    n.style.opacity = 1;
    it.dr[0].style.strokeDashoffset = 1 - inOut(u / d);
    it.q('end').setAttribute('r', 6 * out3((u - d) / 0.16));
    return;
  }
  const d = Math.min(e.kind === 'word' ? 0.5 : 0.36, Math.max(0.12, room * 0.5)), p = out3(u / d);
  const [dx, dy] = e.kind === 'word' ? [0, 70] : (SLIDE[e.motion] || [0, 0]);
  let x = dx * (1 - p), y = dy * (1 - p), s = e.kind === 'word' ? 1.04 - 0.04 * p : (SLIDE[e.motion] ? 1 : 0.82 + 0.18 * p), o = clamp(u / (d * 0.7)), gold = 0;
  for (const a of e.acts || []) {
    const v = t - a.at;
    if (v < 0) continue;
    if (a.do === 'pulse') s *= 1 + 0.1 * Math.sin(Math.PI * clamp(v / 0.32));
    else if (a.do === 'grow') s *= 1 + 0.22 * out3(v / 0.3);
    else if (a.do === 'gold') gold = clamp(v / 0.2);
    else if (a.do === 'move') { const m = inOut(v / (a.dur || 0.6)); x += (a.x - b.x) * m; y += (a.y - b.y) * m; }
    else if (a.do === 'exit') { const m = clamp(v / 0.25); y -= 120 * m * m; o *= 1 - m; }
  }
  n.style.opacity = o;
  n.style.transform = (b.auto ? 'translate(-50%,-50%) ' : '') + `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${s.toFixed(4)})`;
  if (e.acts?.some(a => a.do === 'gold')) {
    const col = gold > 0.5 ? GOLD : tint(e);
    n.style.color = col; n.style.borderColor = gold > 0.5 ? GOLD : '';
    const svg = n.querySelector('svg'); if (svg) svg.style.color = col;
  }
  const draw = clamp(room * 0.6, 0.2, 0.7);
  if (e.kind === 'icon') it.dr.forEach(x_ => { x_.style.strokeDashoffset = 1 - inOut(u / draw); });
  if (e.kind === 'row') it.rows.forEach((g, i) => g.forEach(x_ => { x_.style.strokeDashoffset = 1 - inOut((u - 0.09 * i) / draw); }));
  if (e.kind === 'photo' || e.kind === 'drawing') n.firstChild.style.transform = `scale(${(1 + 0.07 * clamp(u / room)).toFixed(4)})`;   // a slow drift, so no picture is frozen
  if (SIZES[e.kind] && e.kind !== 'icon' && e.kind !== 'row') drawChart(it, u - d * 0.6, room - d * 0.6);
}

let capLine = -1;
function drawCaption(t) {
  let i = -1;
  for (let k = 0; k < CAPS.length; k++) if (CAPS[k].length && CAPS[k][0][0] <= t + 1e-4) i = k;
  if (i !== capLine) {
    capLine = i;
    cap.innerHTML = i < 0 ? '' : '<b>' + CAPS[i].map(([, w, key]) => `<span${key ? ' class="key"' : ''}>${esc(w)}</span>`).join('') + '</b>';
  }
  if (i >= 0) [...cap.querySelectorAll('span')].forEach((sp, k) => sp.classList.toggle('on', CAPS[i][k][0] - 0.03 <= t));
}

function seek(v, t) {
  return new Promise(done => {
    const to = clamp(t, 0, Math.max(0, (v.duration || t) - 0.02));
    if (Math.abs(v.currentTime - to) < 1e-3 && v.readyState >= 2) return done();
    const ok = () => { v.removeEventListener('seeked', ok); done(); };
    v.addEventListener('seeked', ok);
    v.currentTime = to;
    setTimeout(done, 2000);   // a clip that will not seek must not hold the render
  });
}

window.setTime = async t => {
  t = clamp(t, 0, FILM.end);
  const waits = [];
  for (const s of scenes) {
    const o = Math.min(s === scenes[0] ? 1 : clamp((t - s.a) / FADE), s.out > FILM.end ? 1 : 1 - clamp((t - s.out) / FADE));
    const on = t >= s.a - 1e-6 && o > 0;
    s.node.style.display = on ? 'block' : 'none';
    if (!on) continue;
    s.node.style.opacity = o;
    for (const it of s.items) drawItem(it, t, Math.min(s.out, FILM.end));
    if (s.faceV) { s.faceV.style.transform = `scale(${(1 + 0.05 * clamp((t - s.a) / Math.max(0.1, s.visEnd - s.a))).toFixed(4)})`; waits.push(seek(s.faceV, t)); }
  }
  if (L.band && videos.length) { const v = videos[videos.length - 1][0]; v.style.transform = `scale(${(1 + 0.045 * t / FILM.end).toFixed(4)})`; waits.push(seek(v, t)); }
  drawCaption(t);
  const e0 = FILM.end - 2.4;
  end.style.opacity = FILM.brand ? clamp((t - e0) / 0.4) : 0;
  await Promise.all(waits);
};

const natural = await loadSizes();
build(natural);
await document.fonts.ready;
await Promise.all(videos.map(([v]) => v.readyState >= 1 ? 0 : new Promise(r => { v.addEventListener('loadedmetadata', r, { once: true }); v.addEventListener('error', r, { once: true }); })));
await window.setTime(0);
window.sceneReady = true;
