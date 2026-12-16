import manifest from '../data/art-manifest.json';
import { u } from './url';

type Entry = { use: string; w?: number; h?: number; frames?: number; frame_w?: number; frame_h?: number; cx?: number; cy?: number; wpct?: number };
const m = manifest as unknown as Record<string, Entry>;

export function art(name: string) {
  const e = m[name];
  if (!e) throw new Error(`Unknown art asset: ${name}`);
  const src = u(`art/${name}.${e.use}`);
  const s = m[`${name}-s`];
  // optional mobile variant "<name>-s" (800 px wide) becomes a srcset
  const srcset = s ? `${u(`art/${name}-s.${s.use}`)} ${s.w}w, ${src} ${e.w}w` : undefined;
  return { src, srcset, small: s ? u(`art/${name}-s.${s.use}`) : undefined, w: e.w ?? 0, h: e.h ?? 0, n: e.frames ?? 1, fw: e.frame_w ?? e.w ?? 0, fh: e.frame_h ?? e.h ?? 0, cx: e.cx, cy: e.cy, wpct: e.wpct };
}

// true when the optional asset exists (e.g. weather variants of the skyline that the owner may add later)
export const hasArt = (name: string) => name in m;
