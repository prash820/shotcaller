// Captures an HTML timeline frame by frame. The page must define window.setTime(seconds) and set window.sceneReady = true.
// Usage:  DUR=36.9 node tools/shoot.mjs <page.html> <out_dir> [opaque|alpha] [t1,t2,...]
//   DUR   length in seconds (required)      FPS  default 30      W, H  default 1080 x 1920
//   FROM, TO  frame range, for running several captures side by side (with FROM set, the out folder is not wiped)
//   times     a comma-separated list of seconds: writes only those stills
import { mkdirSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { launch, watch } from './_browser.mjs';

const [html, out, mode = 'opaque', only] = process.argv.slice(2);
if (!html || !out || !process.env.DUR) { console.error('Usage: DUR=<seconds> node tools/shoot.mjs <page.html> <out_dir> [opaque|alpha] [t1,t2,...]'); process.exit(1); }
const fps = +(process.env.FPS || 30), seconds = +process.env.DUR;
const W = +(process.env.W || 1080), H = +(process.env.H || 1920);
if (process.env.FROM === undefined && !only) rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const browser = await launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
watch(page);
await page.goto(pathToFileURL(path.resolve(html)).href);
await page.evaluate(() => document.fonts.ready);
await page.waitForFunction(() => window.sceneReady, null, { timeout: 60000 });
const gpu = await page.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'); const e = g && g.getExtension('WEBGL_debug_renderer_info'); return e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : 'n/a'; });
console.log('renderer:', gpu);

const N = Math.round(fps * seconds), F0 = +(process.env.FROM || 0), F1 = Math.min(N, +(process.env.TO || N));
const times = only ? only.split(',').map(Number) : Array.from({ length: F1 - F0 }, (_, i) => (F0 + i) / fps);
for (const t of times) {
  await page.evaluate(x => window.setTime(x), t);
  const f = Math.round(t * fps);
  await page.screenshot({ path: path.join(out, `o_${String(f).padStart(5, '0')}.png`), type: 'png', omitBackground: mode === 'alpha' });
}
await Promise.race([browser.close(), new Promise(r => setTimeout(r, 5000))]);   // a browser that will not close must not hold the render
console.log(`${times.length} frames -> ${out}`);
process.exit(0);
