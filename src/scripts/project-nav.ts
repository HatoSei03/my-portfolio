/** Section chips of a project article: marks the section in view (wayfinding) and keeps its chip visible. No scroll hijacking. */
export function initProjectNav(root: HTMLElement, scroller: HTMLElement | null) {
  const nav = root.querySelector<HTMLElement>('.pnav ul');
  const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('.pnav a'));
  const sections = Array.from(root.querySelectorAll<HTMLElement>('.pbody > section'));
  if (!nav || !links.length || !('IntersectionObserver' in window)) return { destroy() {} };
  const byId = new Map(links.map((a) => [a.getAttribute('href')!.slice(1), a]));
  const seen = new Set<Element>();
  let current: HTMLAnchorElement | null = null;
  const mark = () => {
    const first = sections.find((s) => seen.has(s));
    const a = first ? byId.get(first.id) ?? null : null;
    if (!a || a === current) return;
    current?.removeAttribute('aria-current');
    a.setAttribute('aria-current', 'true');
    current = a;
    const box = nav.getBoundingClientRect(), r = a.getBoundingClientRect();
    if (r.left < box.left || r.right > box.right) nav.scrollLeft += r.left - box.left - (box.width - r.width) / 2;
  };
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
    mark();
  }, { root: scroller, rootMargin: '-18% 0px -62% 0px' });
  sections.forEach((s) => io.observe(s));
  return { destroy() { io.disconnect(); } };
}

/** Anchor jumps that stay inside a scroll container (the drawer) and move focus to the heading. */
export function jumpTo(root: HTMLElement, id: string) {
  const sec = root.querySelector<HTMLElement>(`[id="${id}"]`);
  if (!sec) return;
  const motion = document.documentElement.dataset.motion !== 'off';
  sec.scrollIntoView({ block: 'start', behavior: motion ? 'smooth' : 'auto' });
  sec.querySelector<HTMLElement>('h2, h3')?.focus({ preventScroll: true });
}
