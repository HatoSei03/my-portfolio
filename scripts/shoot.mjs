// Screenshots for milestone reports: node scripts/shoot.mjs [baseUrl] [outDir]
import { chromium } from 'playwright';
const base = process.argv[2] || 'http://127.0.0.1:4321/my_portfolio/';
const out = process.argv[3] || '/tmp/shots';
import { mkdirSync } from 'node:fs';
mkdirSync(out, { recursive: true });
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const pages = ['', 'reviewer/', 'explorer/', 'low-carbon/', 'design-notes/'];
for (const [name, vp] of [['mobile', { width: 390, height: 844 }], ['desktop', { width: 1280, height: 800 }]]) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1 });
  for (const p of pages) {
    const page = await ctx.newPage();
    if (process.env.MOTION === 'off') await page.addInitScript(() => localStorage.setItem('motion', 'off'));
    await page.goto(base + p, { waitUntil: 'networkidle' });
    // scroll through so lazy images load
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
    await page.waitForTimeout(500);
    const file = `${out}/${name}_${p.replace(/\//g, '') || 'gate'}.png`;
    if (p === 'explorer/' && process.env.VIEWS) { for (const id of ['roots', 'mycelium']) { await page.evaluate((i) => document.getElementById(i).scrollIntoView(), id); await page.waitForTimeout(900); await page.screenshot({ path: `${out}/${name}_view_${id}.png` }); } }
    await page.screenshot({ path: file, fullPage: true });
    const sw = await page.evaluate(() => document.documentElement.scrollWidth);
    console.log(name, p || 'gate', 'scrollWidth', sw, 'vs', vp.width);
    await page.close();
  }
  await ctx.close();
}
await browser.close();
