// Shared launcher: finds playwright-core and a Chromium to drive.
// Order: PLAYWRIGHT_CORE (path to the package) -> local node_modules. Browser: CHROME_PATH -> Playwright's own -> system Chrome.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);

function loadPlaywright() {
  for (const id of [process.env.PLAYWRIGHT_CORE, 'playwright-core', 'playwright'].filter(Boolean)) {
    try { return require(id); } catch {}
  }
  throw new Error('playwright-core not found. Run "npm install" in the kit folder, or set PLAYWRIGHT_CORE to the package path.');
}

export async function launch() {
  const { chromium } = loadPlaywright();
  const args = ['--allow-file-access-from-files', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'];
  if (process.platform === 'darwin') args.push('--use-angle=metal');
  const tries = [];
  if (process.env.CHROME_PATH) tries.push({ executablePath: process.env.CHROME_PATH });
  tries.push({}, { channel: 'chrome' });
  let last;
  for (const t of tries) {
    try { return await chromium.launch({ headless: true, args, ...t }); } catch (e) { last = e; }
  }
  throw new Error('No browser could start. Run "npx playwright-core install chromium" or set CHROME_PATH.\n' + last.message);
}

export function watch(page) {
  page.on('console', m => m.type() === 'error' && console.log('PAGE', m.text()));
  page.on('pageerror', e => console.log('ERR', e.message));
}
