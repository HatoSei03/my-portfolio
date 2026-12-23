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

export type Step = { label: string; state: 'done' | 'partial' | 'next' | 'none'; note?: string; word?: string };
/** The short version at the top of every project, in the order the AISS portfolio criteria ask for. */
export type Brief = { background: string; contribution: string; skills: [string, string][]; outcome: string };
export type Project = {
  id: string; slug: string; kicker: string; title: string; subtitle: string; lede: string; tags: string[];
  facts: [string, string][]; status: Step[]; brief: Brief; hero: string; href: string;
  figures: Record<string, any>; sections: { id: string; title: string; html: string }[];
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Keeps the last two words of a line of text together, so no single word is left alone on the last line. Skips tags. */
export function bind(html: string): string {
  let inTag = false, last = -1;
  for (let i = 0; i < html.length; i++) {
    const c = html[i];
    if (c === '<') inTag = true; else if (c === '>') inTag = false; else if (c === ' ' && !inTag) last = i;
  }
  if (last < 1 || !html.slice(last + 1).replace(/<[^>]*>/g, '').trim()) return html;
  return html.slice(0, last) + '\u00a0' + html.slice(last + 1);
}

/** Inline markup. Everything is escaped first, so the Markdown can never inject HTML. Only <sub> is let back in. */
function inline(s: string): string {
  let t = esc(s);
  t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>');
  t = t.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" rel="noopener">$1</a>');
  t = t.replace(/&lt;sub&gt;(.*?)&lt;\/sub&gt;/g, '<sub>$1</sub>');
  t = t.replace(/\b(Hai-Lin|Da-Chao-Gou|Black-faced|Cheng-Ta)\b/g, '<span class="nw">$1</span>');
  t = t.replace(/\{\{draft:\s*([^}]+)\}\}/g, '<span class="draft">Draft: $1</span>');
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
  if (f.wide) extra += ' wide';
  if (f.size === 'lg') extra += ' lg';
  if (f.layout === 'side') extra += ' side';
  if (f.layout === 'phone') extra += ' phone';
  if (f.size === 'xl') extra += ' xl';
  if (f.transparent) extra += ' t';
  let tilt = `--tilt:${f.tilt ?? 0}deg`;
  if (f.video) {
    const p = photo(slug, f.poster);
    tilt += `;--ar:${(p.w / p.h).toFixed(3)}`;
    const v = manifest[`${f.video}-model-video`] ?? manifest[`${f.video}-video`];
    return `<figure class="shot video ${extra}" style="${tilt}"><video controls${f.sound ? '' : ' muted'} playsinline preload="none" width="${p.w}" height="${p.h}" poster="${p.src}" aria-label="${esc(f.alt)}"><source src="${u(`projects/${slug}/${f.video}.mp4`)}" type="video/mp4" /></video><figcaption>${bind(inline(f.caption))}<span class="size">${f.note ? bind(inline(f.note)) + ' ' : ''}(${Math.round((v?.bytes ?? 0) / 1024)} KB)</span></figcaption></figure>`;
  }
  if (f.strip) {
    // Several photos of one moment: one print with one caption. They sit in a row on wide screens and swipe sideways on narrow ones.
    const imgs = (f.strip as { photo: string; alt: string }[]).map((s) => {
      const q = photo(slug, s.photo);
      return `<img src="${q.src}" width="${q.w}" height="${q.h}" alt="${esc(s.alt)}" style="--ar:${(q.w / q.h).toFixed(3)}" loading="lazy" decoding="async" />`;
    }).join('');
    return `<figure class="shot strip ${extra}" style="${tilt}"><div class="reel" role="region" tabindex="0" aria-label="${esc(f.label ?? 'Pictures')}. Scrolls sideways on small screens.">${imgs}</div><figcaption>${bind(inline(f.caption))}</figcaption></figure>`;
  }
  const p = photo(slug, f.photo);
  tilt += `;--ar:${(p.w / p.h).toFixed(3)}`;
  if (f.zoom) {
    // A diagram too detailed for a narrow column: it pans sideways on small screens and opens at full size in a new tab.
    const kb = Math.round((manifest[f.photo]?.bytes ?? 0) / 1024);
    return `<figure class="shot diagram ${extra}" style="${tilt}"><div class="pan" role="region" tabindex="0" aria-label="${esc(f.label ?? 'Diagram')}. Scrolls sideways on small screens."><a href="${p.src}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="${p.src}" width="${p.w}" height="${p.h}" alt="${esc(f.alt)}" loading="lazy" decoding="async" /></a></div><figcaption>${bind(inline(f.caption))}<span class="size"><span class="swipe">Swipe sideways to move around. </span><a href="${p.src}" target="_blank" rel="noopener">${esc(f.openLabel ?? 'Open the diagram at full size')} (new tab, ${kb} KB)</a></span></figcaption></figure>`;
  }
  if (f.open) {
    // a picture with small print (a poster): a larger copy opens in a new tab, and only when asked for
    const big = photo(slug, f.open); const kb = Math.round((manifest[f.open]?.bytes ?? 0) / 1024);
    return `<figure class="shot ${extra}" style="${tilt}"><a href="${big.src}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true" class="zoomlink"><img src="${p.src}" width="${p.w}" height="${p.h}" alt="${esc(f.alt)}" loading="lazy" decoding="async" /></a><figcaption>${bind(inline(f.caption))}<span class="size"><a href="${big.src}" target="_blank" rel="noopener">${esc(f.openLabel ?? 'Open at full size')} (new tab, ${kb} KB)</a></span></figcaption></figure>`;
  }
  return `<figure class="shot ${extra}" style="${tilt}"><img src="${p.src}" width="${p.w}" height="${p.h}" alt="${esc(f.alt)}" loading="lazy" decoding="async" /><figcaption>${bind(inline(f.caption))}</figcaption></figure>`;
}

const SDG: Record<number, string> = { 1: 'No Poverty', 2: 'Zero Hunger', 3: 'Good Health and Well-being', 4: 'Quality Education', 5: 'Gender Equality', 6: 'Clean Water and Sanitation', 7: 'Affordable and Clean Energy', 8: 'Decent Work and Economic Growth', 9: 'Industry, Innovation and Infrastructure', 10: 'Reduced Inequalities', 11: 'Sustainable Cities and Communities', 12: 'Responsible Consumption and Production', 13: 'Climate Action', 14: 'Life Below Water', 15: 'Life on Land', 16: 'Peace, Justice and Strong Institutions', 17: 'Partnerships for the Goals' };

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
    if ((m = line.match(/^###\s+(.*)$/))) { out.push(`<h3 id="${slug}-${slugify(m[1])}">${bind(inline(m[1]))}</h3>`); i++; continue; }
    if ((m = line.match(/^@fig\s+(\S+)/))) { out.push(figure(slug, figs, m[1])); i++; continue; }
    if ((m = line.match(/^@gallery\s+(.+)$/))) {
      const keys = m[1].trim().split(/\s+/);
      out.push(`<div class="gallery" style="--n:${keys.length}">${keys.map((k) => figure(slug, figs, k, 'g')).join('')}</div>`);
      i++; continue;
    }
    if ((m = line.match(/^:::sdg\s*$/))) {
      // Sustainable Development Goals: "- 3: how the project relates". The official icon is shown whole and unaltered.
      const inner: string[] = []; i++;
      while (i < src.length && !/^:::\s*$/.test(src[i])) inner.push(src[i++]);
      i++;
      const items = listItems(inner.filter((l) => l.trim())).items.map((t) => {
        const g = t.match(/^(\d{1,2}):\s*(.*)$/);
        if (!g || !SDG[+g[1]]) throw new Error(`Bad :::sdg line: ${t}`);
        const n = +g[1]; const q = photo(slug, `sdg-${n}`);
        return `<li><img src="${q.src}" width="${q.w}" height="${q.h}" alt="Sustainable Development Goal ${n}: ${SDG[n]}" loading="lazy" decoding="async" /><p><strong>Goal ${n}, ${SDG[n]}.</strong> ${bind(inline(g[2]))}</p></li>`;
      });
      out.push(`<ul class="sdgs">${items.join('')}</ul>`);
      continue;
    }
    if ((m = line.match(/^:::(cards|steps|note|refs)\s*$/))) {
      const kind = m[1]; const inner: string[] = []; i++;
      while (i < src.length && !/^:::\s*$/.test(src[i])) inner.push(src[i++]);
      i++;
      if (kind === 'note') { out.push(`<aside class="note">${blocks(inner, slug, figs)}</aside>`); continue; }
      const { items, ordered } = listItems(inner.filter((l) => l.trim()));
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag} class="${kind}">${items.map((t) => `<li>${bind(inline(t))}</li>`).join('')}</${tag}>`);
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
      out.push(`<blockquote><p>${bind(inline(q.join(' ')))}</p>${cite ? `<footer>${bind(inline(cite))}</footer>` : ''}</blockquote>`); continue;
    }
    if (/^(?:-|\d+\.)\s/.test(line)) {
      const l: string[] = [];
      while (i < src.length && src[i].trim() && !/^(#|@|:::|\||>)/.test(src[i])) l.push(src[i++]);
      const { items, ordered } = listItems(l);
      const tag = ordered ? 'ol' : 'ul';
      out.push(`<${tag}>${items.map((t) => `<li>${bind(inline(t))}</li>`).join('')}</${tag}>`); continue;
    }
    const p: string[] = [];
    while (i < src.length && src[i].trim() && !/^(#|@|:::|\||>|-\s|\d+\.\s)/.test(src[i])) p.push(src[i++]);
    out.push(`<p>${bind(inline(p.join(' ')))}</p>`);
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
/** The five works in the order they are shown everywhere: newest first. */
export const works: Project[] = ['hailin', 'miva', '3dgs', 'juju', 'logit'].map((s) => projects.find((p) => p.slug === s)!);
export const projectById = (id: string) => projects.find((p) => p.id === id);
