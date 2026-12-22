// One sound control for the whole visit. Sound is off until the reader switches it on; after that the choice (on, volume,
// place in the track) is kept in sessionStorage, so it follows the reader from page to page in this tab
// and is gone when the tab is closed. Nothing is stored for a later visit, and nothing is sent anywhere.
// The music and the small sound effects (soundscape.ts) are a separate chunk; it and the music file are downloaded only when sound is on.
// Low-carbon pages do not load this file: that mode is silent on purpose.
import type { Mood, Sfx } from './soundscape';

type Saved = { on: boolean; vol: number; mood: Mood; at: number };
type Engine = ReturnType<typeof import('./soundscape').createSoundscape>;

const KEY = 'sound2'; // new name: the old music had another volume scale
const VOL = 0.5; // the starting volume: moderate, behind the reading
const MOODS: Mood[] = ['sun', 'rain', 'dry'];
const clamp = (n: number) => Math.min(1, Math.max(0, n));

function load(): Saved {
  try {
    const j = JSON.parse(sessionStorage.getItem(KEY) || '{}');
    return { on: !!j.on, vol: clamp(typeof j.vol === 'number' ? j.vol : VOL), mood: MOODS.includes(j.mood) ? j.mood : 'sun', at: Number.isFinite(j.at) ? j.at : 0 };
  } catch { return { on: false, vol: VOL, mood: 'sun', at: 0 }; }
}

let st = load();
const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(st)); } catch { /* storage blocked: the choice just does not travel */ } };

let engine: Engine | null = null;
let booting: Promise<Engine> | null = null;
let armed = false;
let inited = false;
let ducked = false; // the music has stepped aside for a video that has sound
let duckTimer = 0;

const q = <T extends Element>(s: string) => Array.from(document.querySelectorAll<T>(s));

// what the reader sees: off, on, or "on but the browser is waiting for a tap on this page"
function mode(): 'off' | 'on' | 'wait' {
  if (!st.on) return 'off';
  return engine?.running || document.hidden ? 'on' : 'wait';
}

function render(announce = '') {
  const m = mode();
  q<HTMLButtonElement>('[data-sound-toggle]').forEach((b) => {
    b.setAttribute('aria-pressed', String(m !== 'off'));
    const l = b.querySelector('.lbl'); if (l) l.textContent = m === 'off' ? 'Sound off' : m === 'wait' ? 'Tap to resume sound' : 'Sound on';
    b.dataset.state = m;
  });
  q<HTMLElement>('[data-sound-volwrap]').forEach((w) => { w.hidden = m === 'off'; });
  q<HTMLInputElement>('[data-sound-vol]').forEach((r) => { r.value = String(Math.round(st.vol * 100)); });
  const live = document.getElementById('sound-live');
  if (live && announce) live.textContent = announce;
}

async function getEngine(): Promise<Engine> {
  if (engine) return engine;
  booting ??= import('./soundscape').then((m) => (engine = m.createSoundscape()));
  return booting;
}

function onGesture(e: Event) {
  const t = e.target as Element | null;
  if (t?.closest?.('[data-sound-toggle]')) return; // the button handles its own press
  disarm();
  if (engine?.enabled) void engine.resume(); else void begin();
}
function arm() {
  if (armed) return; armed = true;
  ['pointerdown', 'keydown', 'touchend'].forEach((n) => window.addEventListener(n, onGesture, { capture: true }));
}
function disarm() {
  if (!armed) return; armed = false;
  ['pointerdown', 'keydown', 'touchend'].forEach((n) => window.removeEventListener(n, onGesture, { capture: true } as EventListenerOptions));
}

async function begin() {
  const e = await getEngine();
  if (!st.on) return; // switched off while the music was loading
  await e.start({
    vol: st.vol, at: st.at,
    onState: () => { if (engine?.running) disarm(); render(); },
  });
  // if the browser has not let audio start yet, the first tap or key on this page does it
  window.setTimeout(() => { if (st.on && !engine?.running && !document.hidden) { arm(); render(); } }, 700);
  render();
}

async function turnOn(by: 'user' | 'restore') {
  st.on = true; save();
  render();
  try { await begin(); } catch { st.on = false; save(); q('[data-sound-toggle] .lbl').forEach((l) => (l.textContent = 'Sound unavailable')); return; }
  render(by === 'user' ? 'Sound on' : '');
  if (by === 'user') window.setTimeout(() => sfx('hello'), 60);
  document.dispatchEvent(new CustomEvent('soundchange', { detail: { on: true, by } }));
}

async function turnOff() {
  st.at = engine?.position ?? st.at; // switched on again, the music goes on from here
  ducked = false; clearInterval(duckTimer);
  st.on = false; save(); disarm(); render('Sound off');
  await engine?.stop();
  document.dispatchEvent(new CustomEvent('soundchange', { detail: { on: false, by: 'user' } }));
}

function toggle() {
  const m = mode();
  if (m === 'wait') { disarm(); if (engine?.enabled) void engine.resume(); else void begin(); return; } // the press itself is the gesture the browser wanted
  if (m === 'off') void turnOn('user'); else void turnOff();
}

export function setMood(m: Mood) { st.mood = m; save(); }
export function getMood(): Mood { return st.mood; }
export function soundOn() { return st.on; }
// lowers the music just before a page script opens another page
export function dip() { if (st.on) { engine?.fadeOut(0.22); window.setTimeout(() => engine?.fadeIn(), 3000); } }
// one small sound effect; silent unless the reader has switched sound on
export function sfx(name: Sfx, i = 0) { if (st.on) engine?.sfx(name, i); }

export function initSound() {
  if (inited) return; inited = true;
  const root = document.documentElement;
  if (root.hasAttribute('data-lowcarbon')) return;

  q<HTMLButtonElement>('[data-sound-toggle]').forEach((b) => b.addEventListener('click', toggle));
  q<HTMLInputElement>('[data-sound-vol]').forEach((r) => r.addEventListener('input', () => {
    st.vol = clamp(Number(r.value) / 100); save(); engine?.setVolume(st.vol);
    q<HTMLInputElement>('[data-sound-vol]').forEach((o) => { if (o !== r) o.value = r.value; });
  }));
  // M toggles sound, unless the reader is typing or using a modifier key
  document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() !== 'm' || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const t = e.target as HTMLElement | null;
    const typing = t && (t.isContentEditable || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || (t.tagName === 'INPUT' && !/^(range|checkbox|radio|button)$/.test((t as HTMLInputElement).type)));
    if (typing) return;
    toggle();
  });
  // Small sounds for the whole site. Every link and button gives a soft tap, unless it has a sound of its own (data-sfx="...", or
  // "none" when the page's script plays one). data-hover="name:number" gives a sound when a mouse arrives; touch and keys do not trigger it.
  document.addEventListener('click', (e) => {
    const el = (e.target as Element).closest?.<HTMLElement>('a[href], button, summary');
    if (!el || el.hasAttribute('data-sound-toggle')) return;
    const [name, i] = (el.dataset.sfx ?? 'tap').split(':');
    if (name !== 'none') sfx(name as Sfx, Number(i) || 0);
  }, true);
  document.addEventListener('pointerover', (e) => {
    if (e.pointerType !== 'mouse' || !st.on) return;
    const el = (e.target as Element).closest?.<HTMLElement>('[data-hover]');
    if (!el || (e.relatedTarget as Element | null) && el.contains(e.relatedTarget as Element)) return;
    const [name, i] = el.dataset.hover!.split(':');
    sfx(name as Sfx, Number(i) || 0);
  });
  // where the music is, for the next page
  window.addEventListener('pagehide', () => { if (st.on && engine?.enabled) { st.at = engine.position; save(); } });
  // a short dip before another page of this site opens, so the music is not cut off; the next page fades it back in
  window.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest?.('a[href]') as HTMLAnchorElement | null;
    if (!a || a.target === '_blank' || a.hasAttribute('download') || a.origin !== location.origin) return;
    if (a.pathname === location.pathname && a.search === location.search) return;
    if (!st.on || !engine?.running) return;
    e.preventDefault();
    engine.fadeOut(0.2);
    window.setTimeout(() => { location.href = a.href; }, 210);
    window.setTimeout(() => engine?.fadeIn(), 3000); // if the link turned out to be a download, the page stays and the music comes back
  });
  // a page restored from the back-forward cache keeps its old audio graph: bring it back, or follow what other pages decided
  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    st = load();
    if (st.on && engine?.running) { engine.setVolume(st.vol); engine.fadeIn(); render(); }
    else if (st.on) void turnOn('restore');
    else void engine?.stop().then(() => render());
  });
  // a video with sound that the reader starts: the music steps aside while it plays and returns when it stops.
  // While ducked, a slow check also catches a video that was removed (the drawer closed) without a pause event.
  const audible = () => q<HTMLVideoElement>('video').some((v) => !v.paused && !v.ended && !v.muted && v.volume > 0);
  const duck = () => {
    const a = audible();
    if (a && !ducked && st.on && engine?.running) { ducked = true; engine.fadeOut(0.4); duckTimer = window.setInterval(duck, 500); }
    else if (!a && ducked) { ducked = false; clearInterval(duckTimer); engine?.fadeIn(1); }
  };
  ['play', 'pause', 'ended', 'volumechange'].forEach((n) => document.addEventListener(n, (e) => { if ((e.target as Element).tagName === 'VIDEO') duck(); }, true));
  document.addEventListener('visibilitychange', () => { if (document.hidden) engine?.pause(); else { void engine?.resume(); render(); } });
  let test = location.search.includes('soundtest');
  try { test = test || !!sessionStorage.getItem('soundtest'); } catch { /* no storage */ }
  if (test) {
    (window as any).__sound = { probe: () => engine?.probe(), sfx, get track() { return engine?.track; }, get running() { return !!engine?.running; }, get saved() { return { ...st }; } };
  }

  render();
  if (st.on) {
    // same tab, new page: carry on. A browser that counts the earlier tap as permission starts at once;
    // the others show "Tap to resume" and start with the first tap or key on this page.
    if ((navigator as any).userActivation?.hasBeenActive) void turnOn('restore');
    else { void getEngine(); arm(); render(); }
  }
}
