// The "Thao in Wonderland" art (public/art/wl/), made by scripts/optimize-wonderland.py from the owner's sheets.
import manifest from '../data/wl-manifest.json';
import { u } from './url';

type Entry = { use: string; w: number; h: number; frames?: number; frame_w?: number; frame_h?: number };
const m = manifest as unknown as Record<string, Entry>;

export function wl(name: string) {
  const e = m[name];
  if (!e) throw new Error(`Unknown wonderland asset: ${name}`);
  const src = u(`art/wl/${name}.${e.use}`);
  const s = m[`${name}-s`];
  const srcset = s ? `${u(`art/wl/${name}-s.${s.use}`)} ${s.w}w, ${src} ${e.w}w` : undefined;
  return { src, srcset, w: e.w, h: e.h, n: e.frames ?? 1, fw: e.frame_w ?? e.w, fh: e.frame_h ?? e.h };
}
