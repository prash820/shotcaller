// Saves transparent PNG sprites from a sprite page. The page must set window.names (a list) and window.grab(name) -> PNG data URL.
// Usage:  node tools/grab.mjs <sprites.html> <out_dir>
import { writeFileSync, mkdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import { launch, watch } from './_browser.mjs';

const [html, out] = process.argv.slice(2);
if (!html || !out) { console.error('Usage: node tools/grab.mjs <sprites.html> <out_dir>'); process.exit(1); }
mkdirSync(out, { recursive: true });
const browser = await launch();
const page = await browser.newPage({ viewport: { width: 700, height: 700 } });
watch(page);
await page.goto(pathToFileURL(path.resolve(html)).href);
await page.waitForFunction(() => window.sceneReady, null, { timeout: 60000 });
const names = await page.evaluate(() => window.names);
for (const n of names) {
  const d = await page.evaluate(x => window.grab(x), n);
  writeFileSync(path.join(out, `${n}.png`), Buffer.from(d.split(',')[1], 'base64'));
}
await Promise.race([browser.close(), new Promise(r => setTimeout(r, 5000))]);   // a browser that will not close must not hold the render
console.log(`${names.length} sprites -> ${out}`);
process.exit(0);
