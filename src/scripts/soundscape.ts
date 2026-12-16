// Generative background sound for the Explorer. No audio files are downloaded: everything is synthesised with the Web Audio API.
// Off by default; it only starts after the reader presses the Sound button (browsers require that gesture anyway).
// It runs on the audio thread; the only main-thread work is one 250 ms scheduling timer while sound is on.
// sound-control.ts loads this file only when sound is switched on, and carries the choice (on, volume, mood, chord) from page to page.
export type Mood = 'sun' | 'rain' | 'dry';

// Frequencies in Hz (equal temperament, A4 = 440).
const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

const MOODS: Record<Mood, { chords: number[][]; scale: number[]; pluck: number; padLow: number; noise: 'none' | 'rain' | 'wind'; noiseGain: number; bpm: number }> = {
  // C lydian-ish, bright and slow
  sun: { chords: [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 66]], scale: [72, 74, 76, 79, 81, 84], pluck: 0.55, padLow: 900, noise: 'none', noiseGain: 0, bpm: 46 },
  // A minor 9, lower and sparser, with rain noise
  rain: { chords: [[57, 60, 64, 71], [53, 57, 60, 67], [50, 57, 60, 65], [52, 55, 59, 64]], scale: [69, 72, 74, 76, 79], pluck: 0.3, padLow: 520, noise: 'rain', noiseGain: 0.11, bpm: 38 },
  // open fifths, dry wind, a rare high chime
  dry: { chords: [[50, 57, 62, 69], [50, 57, 64, 69], [48, 55, 62, 67]], scale: [74, 77, 79, 81, 86], pluck: 0.16, padLow: 700, noise: 'wind', noiseGain: 0.07, bpm: 32 },
};

export function createSoundscape() {
  let ctx: AudioContext | null = null;
  let master: GainNode;
  let out: GainNode; // the reader's volume, after the compressor
  let verb: ConvolverNode;
  let bus: GainNode; // everything for the current mood goes through here, so a mood change can cross-fade
  let mood: Mood = 'sun';
  let timer = 0;
  let nextAt = 0;
  let step = 0;
  let enabled = false;
  let onChord: ((n: number) => void) | null = null;
  let onState: (() => void) | null = null;
  // slider 0..1 to gain: a squared taper, so equal slider steps sound like equal steps of loudness
  const gainOf = (v: number) => 1.4 * Math.min(1, Math.max(0, v)) ** 2;

  function impulse(c: AudioContext) {
    const len = Math.floor(c.sampleRate * 2.6);
    const buf = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.4);
    }
    return buf;
  }

  function noiseBuffer(c: AudioContext) {
    const buf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2 + w * 0.25; } // brownish noise with a little hiss
    return buf;
  }

  function note(freq: number, when: number, dur: number, peak: number, type: OscillatorType, out: AudioNode, detune = 0) {
    const c = ctx!;
    const o = c.createOscillator(); const g = c.createGain();
    o.type = type; o.frequency.value = freq; o.detune.value = detune;
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(peak, when + Math.min(0.04, dur / 4));
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    o.connect(g).connect(out);
    o.start(when); o.stop(when + dur + 0.05);
  }

  function startBed(m: Mood) {
    const c = ctx!; const cfg = MOODS[m];
    const mbus = c.createGain(); mbus.gain.value = 0; mbus.connect(master); mbus.connect(verb);
    const stops: Array<() => void> = [];
    if (cfg.noise !== 'none') {
      const src = c.createBufferSource(); src.buffer = noiseBuffer(c); src.loop = true;
      const f = c.createBiquadFilter(); const g = c.createGain(); g.gain.value = cfg.noiseGain;
      if (cfg.noise === 'rain') { f.type = 'highpass'; f.frequency.value = 900; const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 7000; src.connect(f).connect(lp).connect(g); }
      else {
        f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = 0.7;
        const lfo = c.createOscillator(); const lg = c.createGain(); lfo.frequency.value = 0.08; lg.gain.value = 260; lfo.connect(lg).connect(f.frequency); lfo.start(); stops.push(() => lfo.stop());
        src.connect(f).connect(g);
      }
      g.connect(mbus); src.start(); stops.push(() => src.stop());
    }
    return { mbus, stops };
  }

  let bed: { mbus: GainNode; stops: Array<() => void> } | null = null;

  function crossfadeTo(m: Mood) {
    const c = ctx!; const t = c.currentTime;
    const old = bed;
    if (old) { old.mbus.gain.cancelScheduledValues(t); old.mbus.gain.setValueAtTime(old.mbus.gain.value, t); old.mbus.gain.linearRampToValueAtTime(0, t + 2.2); setTimeout(() => old.stops.forEach((s) => { try { s(); } catch { /* already stopped */ } }), 2600); }
    bed = startBed(m);
    bed.mbus.gain.setValueAtTime(0, t); bed.mbus.gain.linearRampToValueAtTime(1, t + 2.2);
    bus = bed.mbus; mood = m; step = Math.ceil(step / 8) * 8; nextAt = t + 0.3; // a new mood starts on a fresh chord, and the chord count carries on
  }

  function schedule() {
    if (!ctx || !enabled || ctx.state !== 'running') return;
    const cfg = MOODS[mood]; const beat = 60 / cfg.bpm; // one chord per 8 beats
    while (nextAt < ctx.currentTime + 1.4) {
      const t = nextAt;
      if (step % 8 === 0) {
        onChord?.(step / 8);
        const chord = cfg.chords[(step / 8) % cfg.chords.length];
        chord.forEach((n, i) => {
          const f = hz(n - (i === 0 ? 12 : 0));
          const lp = ctx!.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = cfg.padLow; lp.Q.value = 0.4;
          lp.connect(bus);
          note(f, t, beat * 9, 0.05, 'sine', lp, -4); note(f, t, beat * 9, 0.04, 'triangle', lp, 5);
        });
      }
      if (Math.random() < cfg.pluck) {
        const n = cfg.scale[Math.floor(Math.random() * cfg.scale.length)];
        note(hz(n), t + Math.random() * beat * 0.5, 1.8, mood === 'dry' ? 0.05 : 0.07, mood === 'rain' ? 'sine' : 'triangle', bus);
      }
      if (mood === 'rain' && Math.random() < 0.18) { // a lone drop
        const o = ctx!.createOscillator(); const g = ctx!.createGain(); const dt = t + Math.random() * beat;
        o.type = 'sine'; o.frequency.setValueAtTime(1400 + Math.random() * 900, dt); o.frequency.exponentialRampToValueAtTime(420, dt + 0.12);
        g.gain.setValueAtTime(0.05, dt); g.gain.exponentialRampToValueAtTime(0.0001, dt + 0.16);
        o.connect(g).connect(bus); o.start(dt); o.stop(dt + 0.2);
      }
      step++; nextAt += beat;
    }
  }

  return {
    get enabled() { return enabled; },
    get running() { return !!ctx && ctx.state === 'running'; },
    // Starts the graph and returns at once. If the browser still blocks audio (no gesture on this page yet) the context stays
    // suspended and music begins by itself when resume() is called from the first gesture.
    async start(m: Mood, o: { vol?: number; chord?: number; onChord?: (n: number) => void; onState?: () => void } = {}) {
      if (enabled) return;
      const AC = window.AudioContext || (window as any).webkitAudioContext;
      if (!AC) throw new Error('Web Audio is not available');
      ctx = new AC();
      onChord = o.onChord ?? null; onState = o.onState ?? null;
      ctx.addEventListener('statechange', () => onState?.());
      master = ctx.createGain(); master.gain.value = 0.0001;
      out = ctx.createGain(); out.gain.value = gainOf(o.vol ?? 0.75);
      const comp = ctx.createDynamicsCompressor(); master.connect(comp).connect(out).connect(ctx.destination);
      verb = ctx.createConvolver(); verb.buffer = impulse(ctx);
      const wet = ctx.createGain(); wet.gain.value = 0.35; verb.connect(wet).connect(master);
      bus = master;
      enabled = true;
      step = Math.max(0, Math.floor(o.chord ?? -1) + 1) * 8; // carry on with the next chord of the previous page
      master.gain.exponentialRampToValueAtTime(1, ctx.currentTime + 1.2);
      crossfadeTo(m);
      timer = window.setInterval(schedule, 250);
      ctx.resume().catch(() => { /* stays suspended until a gesture */ });
    },
    setMood(m: Mood) { if (enabled && ctx && m !== mood) crossfadeTo(m); else mood = m; },
    async stop() {
      if (!enabled || !ctx) return;
      enabled = false; clearInterval(timer); onChord = null; onState = null;
      const c = ctx; ctx = null;
      master.gain.cancelScheduledValues(c.currentTime); master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), c.currentTime); master.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.8);
      await new Promise((r) => setTimeout(r, 900));
      bed?.stops.forEach((s) => { try { s(); } catch { /* stopped */ } }); bed = null;
      await c.close();
    },
    pause() { if (ctx && enabled) ctx.suspend(); },
    resume() { if (ctx && enabled) return ctx.resume().catch(() => { /* needs a gesture */ }); },
    setVolume(v: number) { if (ctx && out) out.gain.setTargetAtTime(gainOf(v), ctx.currentTime, 0.05); },
    // short dip before the page changes, and a slower return when the next page (or the back button) brings the music back
    fadeOut(sec = 0.22) { if (ctx && master) { const t = ctx.currentTime; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), t); master.gain.linearRampToValueAtTime(0.0001, t + sec); } },
    fadeIn(sec = 0.9) { if (ctx && master) { const t = ctx.currentTime; master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), t); master.gain.linearRampToValueAtTime(1, t + sec); } },
    // for tests: peak and RMS of the master output, sampled every 100 ms for about 1.5 s
    probe(): Promise<{ peak: number; rms: number }> {
      return new Promise((res) => {
        if (!ctx) return res({ peak: 0, rms: 0 });
        const an = ctx.createAnalyser(); an.fftSize = 2048; out.connect(an);
        const d = new Float32Array(an.fftSize); let peak = 0; let sum = 0; let n = 0; let k = 0;
        const iv = setInterval(() => {
          an.getFloatTimeDomainData(d);
          for (let i = 0; i < d.length; i++) { const a = Math.abs(d[i]); if (a > peak) peak = a; sum += d[i] * d[i]; n++; }
          if (++k >= 15) { clearInterval(iv); out.disconnect(an); res({ peak, rms: Math.sqrt(sum / n) }); }
        }, 100);
      });
    },
  };
}
