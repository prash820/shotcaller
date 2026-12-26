// The edit layer: poster title, two-word captions, pop-up objects and the end card, drawn in HTML over the 3D canvas.
// It is a pure function of time: overlay(t) sets every element for second t, so any frame can be captured on its own.
import { FILM, TITLE, CAPS, POPS } from './beats.js';

const OV = document.getElementById('ov');
const c01 = x => Math.max(0, Math.min(1, x));
const back = k => { k = c01(k); const c = 2.2; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };   // overshoot, then settle

const pops = POPS.map(([name, x, y, s, a, b, r]) => {
  const el = new Image(); el.src = '../../library/sprites/' + name + '.png';
  el.style.cssText = `left:${x - s / 2}px;top:${y - s / 2}px;width:${s}px;height:${s}px;display:none`;
  OV.appendChild(el); return { el, a, b, r };
});
OV.insertAdjacentHTML('beforeend',
  `<div id="title"><div>${TITLE.lines.join('<br>')}<br><span>${TITLE.key}</span></div><small>${TITLE.sub}</small></div>
   <div id="cap"></div><div id="end"><b>${FILM.brand}</b><p>${FILM.sources}</p></div>`);
const T = document.getElementById('title'), KEY = T.querySelector('span'), CAP = document.getElementById('cap'), ENDC = document.getElementById('end');
let capHtml = null;

export function overlay(t) {
  for (const p of pops) {
    const on = t >= p.a && t < p.b; p.el.style.display = on ? 'block' : 'none'; if (!on) continue;
    const k = back((t - p.a) / 0.26), out = c01((t - (p.b - 0.12)) / 0.12), bob = Math.sin((t - p.a) * 2.2 + p.r) * 8;
    p.el.style.transform = `translateY(${(1 - c01((t - p.a) / 0.26)) * 70 + bob}px) scale(${k * (1 - out)}) rotate(${p.r * (0.6 + 0.4 * Math.sin((t - p.a) * 1.7)) + (1 - c01((t - p.a) / 0.3)) * 22}deg)`;
  }
  // title: there on frame 0, pulses on its key word, lifts away when the hook line ends
  const po = c01((t - (TITLE.until - 0.2)) / 0.16), d = t - TITLE.pulseAt;
  T.style.display = t < TITLE.until ? 'block' : 'none'; T.style.opacity = 1 - po; T.style.transform = `translateY(${-60 * po}px)`;
  KEY.style.transform = `rotate(-2deg) scale(${1 + (d > 0 && d < 0.35 ? 0.09 * Math.sin(d / 0.35 * Math.PI) : 0)})`;
  // captions: low in the frame during the hook (under the title), mid-frame afterwards
  let html = '', st = 0; for (const [s, h] of CAPS) if (t >= s) { html = h; st = s; }
  if (html !== capHtml) { CAP.innerHTML = html ? '<b>' + html + '</b>' : ''; capHtml = html; }
  CAP.style.top = (t < TITLE.until ? 1590 : 1225) + 'px';
  CAP.style.transform = `scale(${0.9 + 0.1 * back((t - st) / 0.1)})`; CAP.style.opacity = html ? 1 : 0;
  // end card: sign-off and sources over the last 2.4 seconds
  const e = c01((t - (FILM.end - 2.4)) / 0.4); ENDC.style.opacity = e; document.getElementById('endscrim').style.opacity = e; ENDC.style.transform = `translateY(${(1 - e) * 30}px)`;
}
