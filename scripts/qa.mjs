import { chromium } from 'playwright';
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
for (const [n, vp] of [['m', { width: 390, height: 844 }], ['d', { width: 1280, height: 800 }]]) {
  const ctx = await b.newContext({ viewport: vp });
  const p = await ctx.newPage();
  const errs = []; p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); p.on('pageerror', (e) => errs.push(String(e)));
  await p.goto('http://127.0.0.1:4321/my_portfolio/explorer/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(800);
  await p.screenshot({ path: `/tmp/s2/${n}_top.png` });
  // interactions: weather, lens, seed, pause, keyboard focus
  await p.click('[data-weather-set="rain"]'); await p.waitForTimeout(400); await p.screenshot({ path: `/tmp/s2/${n}_rain.png` });
  await p.click('#pause-motion'); console.log(n, 'motion after pause:', await p.evaluate(() => document.documentElement.dataset.motion), await p.evaluate(() => localStorage.getItem('motion')));
  await p.evaluate(() => document.getElementById('mycelium').scrollIntoView()); await p.waitForTimeout(500);
  await p.click('[data-lens-set="xr"]'); await p.waitForTimeout(300);
  console.log(n, 'visible nodes under XR lens:', await p.evaluate(() => [...document.querySelectorAll('.node')].filter((e) => getComputedStyle(e).display !== 'none').length));
  await p.screenshot({ path: `/tmp/s2/${n}_xr.png` });
  await p.evaluate(() => document.getElementById('vault').scrollIntoView()); await p.click('.seedbtn'); await p.waitForTimeout(300);
  console.log(n, 'seed msg:', await p.textContent('#seed-msg'));
  console.log(n, 'errors:', errs);
  await ctx.close();
}
await b.close();
