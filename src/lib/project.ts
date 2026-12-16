import { parse } from 'yaml';
import photos from '../data/photo-manifest.json';
import { u } from './url';

/**
 * Project pages are Markdown files in src/projects/. The subset below is all they may use, on purpose:
 * `## ` sections, `### ` sub-headings, paragraphs, lists, one table style, `>` quotes, **bold**, *italic*, `code`, links,
 * `:::cards|steps|note|refs` blocks, and `@fig name` / `@gallery a b c` for the `figures:` in the front matter.
 */

type Photo = { use: string; w: number; h: number; bytes: number };
const manifest = photos as unknown as Record<string, Photo>;

export type Step = { label: string; state: 'done' | 'partial' | 'next'; note?: string };
export type Project = {
  id: string; slug: string; kicker: string; title: string; subtitle: string; lede: string; tags: string[];
  facts: [string, string][]; status: Step[]; hero: string; href: string;
  figures: Record<string, any>; sections: { id: string; title: string; html: string }[];
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Inline markup. Everything is escaped first, so the Markdown can never inject HTML. Only <sub> is let back in. */
function inline(s: string): string {
  let t = esc(s);
  t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>');
  t = t.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" rel="noopener">$1</a>');
  t = t.replace(/&lt;sub&gt;(.*?)&lt;\/sub&gt;/g, '<sub>$1</sub>');
  return t;
}

export function photo(slug: string, name: string) {
  const p = manifest[name];
  if (!p) throw new Error(`Unknown photo: ${name}`);
  return { src: u(`projects/${slug}/${name}.${p.use}`), w: p.w, h: p.h };
}

function figure(slug: string, figs: Record<string, any>, key: string, extra = ''): string {
  const f = figs[key];
  if (!f) throw new Error(`Unknown figure: ${key}`);
  let tilt = `--tilt:${f.tilt ?? 0}deg`;
  if (f.video) {
    const p = photo(slug, f.poster);
    tilt += `;--ar:${(p.w / p.h).toFixed(3)}`;
    const v = manifest[`${f.video}-model-video`] ?? manifest[`${f.video}-video`];
    return `<figure class="shot video ${extra}" style="${tilt}"><video controls muted playsinline preload="none" width="${p.w}" height="${p.h}" poster="${p.src}" aria-label="${esc(f.alt)}"><source src="${u(`projects/${slug}/${f.video}.mp4`)}" type="video/mp4" /></video><figcaption>${inline(f.caption)} <span class="size">(${Math.round((v?.bytes ?? 0) / 1024)} KB)</span></figcaption></figure>`;
  }
  const p = photo(slug, f.photo);
  tilt += `;--ar:${(p.w / p.h).toFixed(3)}`;
  return `<figure class="shot ${extra}" style="${tilt}"><img src="${p.src}" width="${p.w}" height="${p.h}" alt="${esc(f.alt)}" loading="lazy" decoding="async" /><figcaption>${inline(f.caption)}</figcaption></figure>`;
}

function listItems(lines: string[]): { ordered: boolean; items: string[] } {
  const items: string[] = [];
  const ordered = /^\d+\.\s/.test(lines[0]);
  for (const l of lines) {
    const m = l.match(/^(?:\d+\.|-)\s+(.*)$/);
    if (m) items.push(m[1]); else if (items.length) items[items.length - 1] += ' ' + l.trim();
  }
  return { ordered, items };
}

function table(lines: string[]): string {
  const row = (l: string) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
  const head = row(lines[0]);
  const body = lines.slice(2).map(row);
  return `<div class="tablewrap"><table class="eq"><thead><tr>${head.map((h, i) => `<th scope="col"${i === 0 && !h ? ' class="vh-cell"' : ''}>${h ? inline(h) : '<span class="vh">Item</span>'}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr><th scope="row">${inline(r[0])}</th>${r.slice(1).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function blocks(src: string[], slug: string, figs: Record<string, any>): string {
  const out: string[] = [];
  let i = 0;
  while (i < src.length) {
    const line = src[i];
    if (!line.trim()) { i++; continue; }
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^###\s+(.*)$/))) { out.push(`<h3 id="${slug}-${slugify(m[1])}">${inline(m[1])}</h3>`); i++; continue; }
    if ((m = line.match(/^@fig\s+(\S+)/))) { out.push(figure(slug, figs, m[1])); i++; continue; }
    if ((m = line.match(/^@gallery\s+(.+)$/))) {
      const keys = m[1].trim().split(/\s+/);
      out.push(`<div class="gallery" style="--n:${keys.length}">${keys.map((k) => figure(slug, figs, k, 'g')).join('')}</div>`);
      i++; continue;
    }
    if ((m = line.match(/^:::(cards|steps|note|refs)\s*$/))) {
      const kind = m[1]; const inner: string[] = []; i++;
      while (i < src.length && !/^:::\s*$/.test(src[i])) inner.push(src[i++]);
      i++;
      if (kind === 'note') { out.push(`<aside class="note">${blocks(inner, slug, figs)}</aside>`); continue; }
      const { items, ordered } = listItems(inner.filter((l) => l.trim()));
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag} class="${kind}">${items.map((t) => `<li>${inline(t)}</li>`).join('')}</${tag}>`);
      continue;
    }
    if (line.startsWith('|')) {
      const t: string[] = [];
      while (i < src.length && src[i].startsWith('|')) t.push(src[i++]);
      out.push(table(t)); continue;
    }
    if (line.startsWith('>')) {
      const q: string[] = [];
      while (i < src.length && src[i].startsWith('>')) q.push(src[i++].replace(/^>\s?/, ''));
      const cite = q.length > 1 && q[q.length - 1].startsWith('—') ? q.pop()!.replace(/^—\s*/, '') : '';
      out.push(`<blockquote><p>${inline(q.join(' '))}</p>${cite ? `<footer>${inline(cite)}</footer>` : ''}</blockquote>`); continue;
    }
    if (/^(?:-|\d+\.)\s/.test(line)) {
      const l: string[] = [];
      while (i < src.length && src[i].trim() && !/^(#|@|:::|\||>)/.test(src[i])) l.push(src[i++]);
      const { items, ordered } = listItems(l);
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag}>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</${tag}>`); continue;
    }
    const p: string[] = [];
    while (i < src.length && src[i].trim() && !/^(#|@|:::|\||>|-\s|\d+\.\s)/.test(src[i])) p.push(src[i++]);
    out.push(`<p>${inline(p.join(' '))}</p>`);
  }
  return out.join('\n');
}

const files = import.meta.glob('../projects/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

function load(raw: string): Project {
  const m = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error('Project file needs front matter');
  const fm = parse(m[1]) as any;
  const sections: Project['sections'] = [];
  let cur: string[] | null = null; let title = '';
  const flush = () => { if (cur) sections.push({ id: slugify(title), title, html: blocks(cur, fm.slug, fm.figures ?? {}) }); };
  for (const l of m[2].split('\n')) {
    const h = l.match(/^##\s+(.*)$/);
    if (h) { flush(); title = h[1]; cur = []; } else if (cur) cur.push(l);
  }
  flush();
  return { ...fm, figures: fm.figures ?? {}, href: u(`projects/${fm.slug}/`), sections } as Project;
}

export const projects: Project[] = Object.values(files).map(load);
export const projectById = (id: string) => projects.find((p) => p.id === id);
