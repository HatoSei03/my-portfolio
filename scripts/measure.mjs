// Measures the built site (served by `astro preview`) and writes src/data/measurements.json.
// Usage: CHROMIUM_PATH=... node scripts/measure.mjs [baseUrl]
// Honest scope: transfer = body bytes, text assets gzip-compressed locally (an approximation of what GitHub Pages sends);
// CO2 = CO2.js Sustainable Web Design Model v4 from bytes only; CPU/frames are from headless Chromium without a GPU.
import { chromium } from 'playwright';
import { gzipSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';
import { co2 } from '@tgwf/co2';

const SETTLE_MS = 14000; // every one-off animation on the Explorer has ended by then (the breeze, started at 5.6 s, is the last)
const base = process.argv[2] || 'http://127.0.0.1:4321/my_portfolio/';
const pages = { gate: '', reviewer: 'reviewer/', explorer: 'explorer/', 'low-carbon': 'low-carbon/', 'design-notes': 'design-notes/' };
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const swd = new co2({ model: 'swd', version: 4 });
const isText = (t = '') => /(html|css|javascript|json|svg|xml|text)/.test(t);

async function load(url, { scroll = false, motion = 'on', throttle = 1 } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.addInitScript((m) => localStorage.setItem('motion', m), motion);
  const res = [];
  page.on('response', async (r) => {
    try {
      const body = await r.body();
      const type = r.headers()['content-type'] || '';
      res.push({ url: r.url().replace(base, '/'), type, raw: body.length, transfer: isText(type) ? gzipSync(body).length : body.length });
    } catch { /* aborted */ }
  });
  const cdp = await ctx.newCDPSession(page);
  if (throttle > 1) await cdp.send('Emulation.setCPUThrottlingRate', { rate: throttle });
  await page.goto(url, { waitUntil: 'networkidle' });
  if (scroll) {
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } });
    await page.waitForLoadState('networkidle');
  }
  return { ctx, page, cdp, res };
}
const sum = (a, k) => a.reduce((s, x) => s + x[k], 0);

const out = { measuredAt: new Date().toISOString(), base, method: 'headless Chromium (no GPU), mobile viewport 390x844 @2x, fresh cache; text assets gzip-estimated', pages: {} };

for (const [name, p] of Object.entries(pages)) {
  const a = await load(base + p);
  const initial = a.res.slice();
  await a.ctx.close();
  let full = initial;
  if (name === 'explorer') { const b = await load(base + p, { scroll: true }); full = b.res; await b.ctx.close(); }
  const js = initial.filter((r) => /javascript/.test(r.type));
  // Astro inlines small scripts into the HTML, so count inline <script> bodies as JavaScript too
  const html = await (await fetch(base + p)).text();
  const inlineJs = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map((x) => gzipSync(Buffer.from(x[1])).length).reduce((a, b) => a + b, 0);
  const img = initial.filter((r) => /image/.test(r.type));
  const bytes = sum(initial, 'transfer');
  out.pages[name] = {
    requests: initial.length,
    transferKB: +(bytes / 1024).toFixed(1),
    jsGzipKB: +((sum(js, 'transfer') + inlineJs) / 1024).toFixed(2),
    imagesKB: +(sum(img, 'transfer') / 1024).toFixed(1),
    fullKB: +(sum(full, 'transfer') / 1024).toFixed(1),
    gCO2eInitial: +swd.perByte(bytes).toFixed(4),
    gCO2eFull: +swd.perByte(sum(full, 'transfer')).toFixed(4),
    biggest: initial.sort((x, y) => y.transfer - x.transfer).slice(0, 5).map((r) => `${r.url} ${(r.transfer / 1024).toFixed(1)} KB`),
  };
  console.log(name, out.pages[name].transferKB, 'KB initial;', out.pages[name].fullKB, 'KB after full scroll');
}

// Idle CPU: share of wall time the main thread was busy, 10 s after load, no input
async function idleCpu(path, motion) {
  const { ctx, page, cdp } = await load(base + path, { motion });
  await cdp.send('Performance.enable');
  await page.waitForTimeout(SETTLE_MS); // let the finite entrance, twinkle and breeze animations end (the last one ends at about 12.8 s)
  const m0 = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]));
  await page.waitForTimeout(10000);
  const m1 = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]));
  await ctx.close();
  const dt = m1.Timestamp - m0.Timestamp;
  return +(((m1.TaskDuration - m0.TaskDuration) / dt) * 100).toFixed(2);
}
// Settling phase: main-thread share during the first 8 s after load, while the one-off entrance animations play
async function settleCpu(path) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  await page.addInitScript(() => localStorage.setItem('motion', 'on'));
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Performance.enable');
  await page.goto(base + path, { waitUntil: 'load' });
  const get = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]));
  const m0 = await get(); await page.waitForTimeout(8000); const m1 = await get();
  await ctx.close();
  return +(((m1.TaskDuration - m0.TaskDuration) / (m1.Timestamp - m0.Timestamp)) * 100).toFixed(2);
}

// Motion inventory on the Explorer: which properties are animated, how many elements move at once, and what is still running afterwards
async function motionInventory() {
  const settleMs = SETTLE_MS;
  const { ctx, page } = await load(base + 'explorer/', { motion: 'on' });
  const r = await page.evaluate(async (settleMs) => {
    const skip = new Set(['offset', 'easing', 'composite', 'computedOffset']);
    const props = new Set(); let peak = 0; let peakNoText = 0;
    const sample = () => {
      const run = document.getAnimations().filter((a) => a.playState === 'running' && a.timeline instanceof DocumentTimeline && (() => { const t = a.effect.getComputedTiming(); return t.localTime !== null && t.localTime >= t.delay && t.localTime < t.delay + t.activeDuration; })()); // only animations that are moving now, not ones waiting on a delay or finished
      const els = new Set(run.map((a) => a.effect && a.effect.target).filter(Boolean));
      peak = Math.max(peak, els.size);
      const vis = [...els].filter((e) => { const b = e.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight && !e.closest('.content'); });
      peakNoText = Math.max(peakNoText, vis.length);
      run.forEach((a) => { try { a.effect.getKeyframes().forEach((k) => Object.keys(k).forEach((p) => skip.has(p) || props.add(p))); } catch (e) {} });
    };
    const t0 = performance.now();
    while (performance.now() - t0 < settleMs) { sample(); await new Promise((x) => setTimeout(x, 50)); }
    const left = document.getAnimations().filter((a) => a.playState === 'running' && a.timeline instanceof DocumentTimeline).length;
    const scrollLinked = document.getAnimations().filter((a) => !(a.timeline instanceof DocumentTimeline)).length;
    return { props: [...props].sort(), peakAnimatedElements: peak, peakIllustrationElementsInView: peakNoText, timeBasedRunningAfterSettle: left, settleSeconds: settleMs / 1000, scrollLinkedAnimations: scrollLinked };
  }, settleMs);
  // second scenario: scroll the skyline into view (pinwheel, glints and any weather overlays start then) and count what moves for 7 s
  r.skyline = await page.evaluate(async () => {
    document.querySelector('.city').scrollIntoView({ block: 'center' });
    let peak = 0; const t0 = performance.now();
    while (performance.now() - t0 < 7000) {
      const run = document.getAnimations().filter((a) => a.playState === 'running' && a.timeline instanceof DocumentTimeline && (() => { const t = a.effect.getComputedTiming(); return t.localTime !== null && t.localTime >= t.delay && t.localTime < t.delay + t.activeDuration; })());
      peak = Math.max(peak, new Set(run.map((a) => a.effect && a.effect.target).filter(Boolean)).size);
      await new Promise((x) => setTimeout(x, 50));
    }
    const left = document.getAnimations().filter((a) => a.playState === 'running' && a.timeline instanceof DocumentTimeline).length;
    return { peakAnimatedElements: peak, timeBasedRunningAfter7s: left };
  });
  await ctx.close();
  return r;
}
out.motionInventory = await motionInventory();
console.log('motion inventory', JSON.stringify(out.motionInventory));
out.settleCpuPercent = { 'explorer first 8 s (motion on)': await settleCpu('explorer/') };
console.log('settling CPU %', out.settleCpuPercent);

out.idleCpuPercent = {
  reviewer: await idleCpu('reviewer/', 'on'),
  'low-carbon': await idleCpu('low-carbon/', 'on'),
  'explorer (motion on)': await idleCpu('explorer/', 'on'),
  'explorer (motion paused)': await idleCpu('explorer/', 'off'),
};
console.log('idle CPU %', out.idleCpuPercent);

// Frame pacing while scrolling the Explorer (rAF inside the test only; 4x CPU throttle as the brief asks)
async function frames(throttle) {
  const { ctx, page } = await load(base + 'explorer/', { scroll: true, throttle });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
  const r = await page.evaluate(async () => {
    const dts = []; let last = performance.now(); const total = document.body.scrollHeight - innerHeight; let y = 0;
    await new Promise((done) => { function step(t) { dts.push(t - last); last = t; y += 24; window.scrollTo(0, y); if (y < total) requestAnimationFrame(step); else done(); } requestAnimationFrame(step); });
    dts.shift(); dts.sort((a, b) => a - b);
    return { frames: dts.length, p50: dts[Math.floor(dts.length * 0.5)], p95: dts[Math.floor(dts.length * 0.95)], over33: dts.filter((d) => d > 33.4).length };
  });
  await ctx.close();
  return r;
}
out.explorerScroll = { cpu1x: await frames(1), cpu4x: await frames(4) };
console.log('scroll frames', JSON.stringify(out.explorerScroll));

// Generated soundscape: output level of each weather mood, read from an AnalyserNode on the master bus (page exposes window.__sound only with ?soundtest).
// Levels say "is it audible and not clipping"; they do not say whether it sounds good, which only a listener can judge.
async function soundLevels() {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  await page.goto(base + 'explorer/?soundtest', { waitUntil: 'load' });
  await page.click('#toggle-sound');
  await page.waitForTimeout(3500);
  const dbfs = (v) => +(20 * Math.log10(Math.max(v, 1e-6))).toFixed(1);
  const res = {};
  for (const [mood, label] of [['sun', null], ['rain', 'Rain'], ['dry', 'Dry spell']]) {
    if (label) { await page.click(`button[data-weather-set="${mood}"]`); await page.waitForTimeout(3500); }
    const r = await page.evaluate(() => window.__sound.probe());
    res[mood] = { peakDbfs: dbfs(r.peak), rmsDbfs: dbfs(r.rms) };
  }
  const label = await page.textContent('#toggle-sound .lbl');
  await page.click('#toggle-sound');
  await ctx.close();
  return { moods: res, buttonLabelWhenOn: label };
}
out.sound = await soundLevels();
console.log('sound levels', JSON.stringify(out.sound));

// Contrast (WCAG 2.x) for the text pairs used on the site
const lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return +((x + 0.05) / (y + 0.05)).toFixed(2); };
const pairs = [
  ['body text on cream', '#3f2a20', '#f4ecd8'], ['body text on card', '#3f2a20', '#fbf6e8'], ['links/headings (forest) on cream', '#2f5d3a', '#f4ecd8'],
  ['forest on card', '#2f5d3a', '#fbf6e8'], ['tagline (earth) on cream', '#6b4a38', '#f4ecd8'], ['button text on forest', '#f4ecd8', '#2f5d3a'],
  ['cream on roots brown', '#f4ecd8', '#4f3629'], ['heading on roots brown', '#f8e8b8', '#6b4a38'], ['cream on vault teal', '#f4ecd8', '#23403a'],
  ['draft note text on its fill', '#3f2a20', '#fff6d8'], ['tag text on tag fill', '#2f5d3a', '#e3ebc9'], ['when/meta (earth) on card', '#6b4a38', '#fbf6e8'],
];
out.contrast = pairs.map(([n, f, b]) => ({ pair: n, fg: f, bg: b, ratio: cr(f, b), AA: cr(f, b) >= 4.5 }));
console.log(out.contrast.filter((c) => !c.AA));

await browser.close();
writeFileSync('src/data/measurements.json', JSON.stringify(out, null, 1));
console.log('wrote src/data/measurements.json');
