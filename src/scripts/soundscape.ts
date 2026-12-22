// Background music and small fairy sounds. Off by default; it only starts after the reader presses the Sound button.
// Music: "Bring Me The Sky" by Scott Buckley (CC BY 4.0), chosen by the owner. It streams from this site while it plays and starts
// again when it ends. Effects: made by code (Web Audio), no files; their notes are from E major, the key of the track.
// sound-control.ts loads this file only when sound is switched on, and carries the choice (on, volume, place in the track) from page to page.
export type Mood = 'sun' | 'rain' | 'dry'; // weather of the old Explorer (_explorer-v1); the music no longer follows it

export type Sfx = 'tap' | 'hover' | 'pop' | 'open' | 'door' | 'knock' | 'run' | 'fall' | 'land' | 'spark' | 'pick' | 'plant' | 'water' | 'grow' | 'leaf' | 'tick' | 'hello';

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
const FILES = [['audio/ogg; codecs="opus"', 'audio/bring-me-the-sky.ogg'], ['audio/mp4; codecs="mp4a.40.2"', 'audio/bring-me-the-sky.m4a']];

const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);
// E major pentatonic from E5 upwards: any two of these notes sound well together, and with the music
const SCALE = [76, 78, 80, 83, 85, 88, 90, 92, 95, 97, 100];
const n = (i: number) => hz(SCALE[Math.max(0, Math.min(SCALE.length - 1, i))]);

export function createSoundscape() {
  let ctx: AudioContext | null = null;
  let el: HTMLAudioElement | null = null;
  let fade: GainNode;  // music only: fades in and out, steps aside for videos
  let out: GainNode;   // music volume
  let fx: GainNode;    // effects volume
  let safe: DynamicsCompressorNode; // last step: music and effects together never clip at full volume
  let send: GainNode;  // effects into a short bright room
  let enabled = false;
  let onState: (() => void) | null = null;
  const last: Record<string, number> = {};
  // slider 0..1 to gain, squared, so equal steps sound equal. The prepared file is about -23 LUFS: at the starting 50% it plays
  // near -28 LUFS, a moderate background level. Effects follow the slider too, a little less steeply, so they stay audible.
  const clamp = (v: number) => Math.min(1, Math.max(0, v));
  const musicGain = (v: number) => 1.9 * clamp(v) ** 2;
  const fxGain = (v: number) => 1.5 * clamp(v) ** 1.3;

  function room(c: AudioContext) {
    const len = Math.floor(c.sampleRate * 1.6), buf = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
    return buf;
  }

  // ---- the small instruments ----
  function tone(f: number, t: number, dur: number, vol: number, o: { type?: OscillatorType; to?: number; attack?: number; dry?: boolean } = {}) {
    const c = ctx!, osc = c.createOscillator(), g = c.createGain();
    osc.type = o.type ?? 'sine'; osc.frequency.setValueAtTime(f, t);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + dur * 0.8);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + (o.attack ?? 0.004));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(fx); if (!o.dry) g.connect(send);
    osc.start(t); osc.stop(t + dur + 0.02);
  }
  // a music-box bell: the note, and two quick high partials that give it the glassy start
  function bell(f: number, t: number, vol = 0.12, dur = 1.1) {
    tone(f, t, dur, vol); tone(f * 2, t, dur * 0.5, vol * 0.28); tone(f * 5.4, t, 0.09, vol * 0.16);
  }
  // fairy dust: tiny bells scattered upwards or downwards
  function dust(t: number, count: number, span: number, from: number, to: number, vol = 0.05) {
    for (let i = 0; i < count; i++) { const k = i / Math.max(1, count - 1); bell(n(Math.round(from + (to - from) * k)) * 2, t + span * k + Math.random() * 0.025, vol * (0.6 + Math.random() * 0.4), 0.5); }
  }
  // a breath of air (leaves, a page, falling): filtered noise that swells and fades
  function air(t: number, dur: number, vol: number, f0: number, f1: number) {
    const c = ctx!, len = Math.ceil(c.sampleRate * dur), b = c.createBuffer(1, len, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = b; f.type = 'bandpass'; f.Q.value = 0.9; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(fx); s.start(t);
  }
  const wood = (t: number, f = 300, vol = 0.2) => { tone(f, t, 0.09, vol, { type: 'triangle', to: f * 0.62 }); };
  const drop = (t: number, f = 700, vol = 0.1) => { tone(f, t, 0.13, vol, { to: f * 1.9 }); };

  const play: Record<Sfx, (t: number, i: number) => void> = {
    tap: (t) => { bell(n(5), t, 0.08, 0.35); },
    hover: (t, i) => { bell(n(5 + (i % 5)), t, 0.035, 0.4); },
    pop: (t, i) => { drop(t, 420 + i * 90, 0.2); bell(n(3 + i * 2), t + 0.07, 0.12); dust(t + 0.12, 5, 0.28, 3 + i, 8 + i, 0.035); },
    open: (t) => { air(t, 0.35, 0.05, 900, 3200); [0, 2, 3, 5].forEach((k, j) => bell(n(k), t + 0.08 + j * 0.085, 0.09)); dust(t + 0.45, 5, 0.3, 5, 10, 0.03); },
    door: (t, i) => { wood(t, 240, 0.1); bell(n(i), t + 0.06, 0.06, 0.6); bell(n(i + 2), t + 0.15, 0.06, 0.7); },
    knock: (t) => { wood(t, 330, 0.26); wood(t + 0.15, 330, 0.26); wood(t + 0.3, 390, 0.22); bell(n(5), t + 0.42, 0.08, 0.5); },
    run: (t) => { for (let k = 0; k < 7; k++) { wood(t + k * 0.12, 520 + (k % 2) * 90, 0.075); if (k % 2) bell(n(3 + k), t + k * 0.12, 0.03, 0.3); } },
    fall: (t) => { air(t, 1.2, 0.045, 2600, 500); for (let k = 0; k < 9; k++) bell(n(10 - k), t + k * 0.09 + k * k * 0.004, 0.06, 0.7); },
    land: (t) => { tone(200, t, 0.28, 0.2, { to: 340 }); wood(t, 190, 0.16); dust(t + 0.12, 6, 0.35, 2, 8, 0.04); },
    spark: (t, i) => { bell(n(5 + (i % 3)), t, 0.08); dust(t + 0.05, 7, 0.4, 3, 10, 0.035); },
    pick: (t, i) => { drop(t, 520, 0.06); bell(n(i), t + 0.03, 0.09, 0.7); },
    plant: (t) => { wood(t, 210, 0.22); [0, 3, 5, 8].forEach((k, j) => bell(n(k), t + 0.16 + j * 0.13, 0.1)); },
    water: (t) => { for (let k = 0; k < 7; k++) drop(t + k * 0.2 + Math.random() * 0.06, 620 + Math.random() * 520, 0.05); },
    grow: (t) => { for (let k = 0; k < 9; k++) bell(n(k), t + k * 0.075, 0.05 + k * 0.004, 0.8); dust(t + 0.75, 6, 0.4, 5, 10, 0.035); },
    leaf: (t) => { air(t, 0.32, 0.055, 2200, 4200); bell(n(8), t + 0.1, 0.03, 0.5); },
    tick: (t) => { wood(t, 900, 0.05); wood(t + 0.22, 700, 0.05); wood(t + 0.44, 900, 0.05); wood(t + 0.66, 700, 0.05); bell(n(5), t + 0.86, 0.05, 0.7); },
    hello: (t) => { [0, 3, 5, 7].forEach((k, j) => bell(n(k), t + j * 0.09, 0.09)); dust(t + 0.38, 8, 0.5, 4, 10, 0.035); },
  };

  const ramp = (to: number, sec: number) => { if (!ctx || !fade) return; const t = ctx.currentTime; fade.gain.cancelScheduledValues(t); fade.gain.setValueAtTime(fade.gain.value, t); fade.gain.linearRampToValueAtTime(to, t + sec); };

  return {
    get enabled() { return enabled; },
    get running() { return !!ctx && ctx.state === 'running' && !!el && !el.paused; },
    get position() { return el?.currentTime ?? 0; },
    // Builds the graph and tries to play. If the browser still blocks sound (no gesture on this page yet) nothing is heard
    // until resume() is called from the first gesture.
    async start(o: { vol?: number; at?: number; onState?: () => void } = {}) {
      if (enabled) return;
      const AC = window.AudioContext || (window as any).webkitAudioContext;
      if (!AC) throw new Error('Web Audio is not available');
      ctx = new AC() as AudioContext;
      for (const k in last) delete last[k]; // a new audio clock starts at 0: old times would keep every effect silent until it caught up
      onState = o.onState ?? null;
      const changed = () => onState?.();
      ctx.addEventListener('statechange', changed);
      el = new Audio();
      const file = FILES.find(([type]) => el!.canPlayType(type)) ?? FILES[1];
      el.preload = 'auto'; el.loop = true; // the end of the track leads back to its beginning
      el.addEventListener('playing', changed); el.addEventListener('pause', changed);
      const at = o.at ?? 0;
      if (at > 1) el.addEventListener('loadedmetadata', () => { if (at < el!.duration - 2) el!.currentTime = at; }, { once: true });
      el.src = base + file[1];
      fade = ctx.createGain(); fade.gain.value = 0;
      safe = ctx.createDynamicsCompressor(); safe.threshold.value = -3; safe.knee.value = 0; safe.ratio.value = 20; safe.attack.value = 0.002; safe.release.value = 0.2;
      safe.connect(ctx.destination);
      out = ctx.createGain(); out.gain.value = musicGain(o.vol ?? 0.5);
      ctx.createMediaElementSource(el).connect(fade).connect(out).connect(safe);
      fx = ctx.createGain(); fx.gain.value = fxGain(o.vol ?? 0.5);
      const limit = ctx.createDynamicsCompressor(); fx.connect(limit).connect(safe); // several effects at once must not clip
      const verb = ctx.createConvolver(); verb.buffer = room(ctx);
      send = ctx.createGain(); send.gain.value = 0.3; send.connect(verb).connect(fx);
      enabled = true;
      await this.resume();
    },
    async stop() {
      if (!enabled || !ctx) return;
      enabled = false; onState = null;
      ramp(0, 0.6);
      const c = ctx, a = el; ctx = null; el = null;
      await new Promise((r) => setTimeout(r, 650));
      if (a) { a.pause(); a.removeAttribute('src'); a.load(); } // also stops the download
      await c.close();
    },
    pause() { if (ctx && enabled) { el?.pause(); void ctx.suspend(); } },
    // Never waits for the browser: a blocked context leaves resume() pending until a gesture.
    resume() {
      if (!ctx || !enabled || !el) return;
      ctx.resume().catch(() => { /* needs a gesture */ });
      el.play().then(() => ramp(1, 1.6)).catch(() => { /* needs a gesture */ });
    },
    setVolume(v: number) { if (ctx) { out.gain.setTargetAtTime(musicGain(v), ctx.currentTime, 0.05); fx.gain.setTargetAtTime(fxGain(v), ctx.currentTime, 0.05); } },
    // the music steps aside before the page changes or for a video, and comes back
    fadeOut(sec = 0.22) { ramp(0, sec); },
    fadeIn(sec = 0.9) { ramp(1, sec); },
    // one small sound; the same one is not repeated within 90 ms, and hover sounds keep a wider distance
    sfx(name: Sfx, i = 0) {
      if (!ctx || !enabled || ctx.state !== 'running') return;
      const t = ctx.currentTime;
      if (t - (last[name] ?? -9) < (name === 'hover' ? 0.16 : name === 'tick' ? 1.2 : 0.09)) return;
      last[name] = t;
      play[name](t + 0.005, i);
    },
    // for tests: peak and RMS of music and effects, sampled every 50 ms for about 1.5 s
    probe(): Promise<{ music: { peak: number; rms: number }; fx: { peak: number; rms: number }; all: { peak: number; rms: number } }> {
      const none = { peak: 0, rms: 0 };
      if (!ctx) return Promise.resolve({ music: none, fx: none, all: none });
      const read = (node: AudioNode) => {
        const an = ctx!.createAnalyser(); an.fftSize = 2048; node.connect(an);
        const d = new Float32Array(an.fftSize); let peak = 0, sum = 0, k = 0;
        return { step() { an.getFloatTimeDomainData(d); for (const x of d) { peak = Math.max(peak, Math.abs(x)); sum += x * x; k++; } }, end() { node.disconnect(an); return { peak, rms: Math.sqrt(sum / k) }; } };
      };
      const a = read(out), b = read(fx), c = read(safe);
      return new Promise((res) => { let k = 0; const iv = setInterval(() => { a.step(); b.step(); c.step(); if (++k >= 30) { clearInterval(iv); res({ music: a.end(), fx: b.end(), all: c.end() }); } }, 50); });
    },
    get track() { return el; },
  };
}
