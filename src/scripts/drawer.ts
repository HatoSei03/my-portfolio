import { initProjectNav, jumpTo } from './project-nav';

/**
 * Case-study drawer. The links are real links to /projects/<slug>/, so everything works without JS.
 * With JS the page is fetched only when asked for, its <article> is shown in a modal <dialog>
 * (focus trap, Esc, inert page behind come from the platform), and the browser Back button closes it.
 */
export function initDrawer(onClose?: () => void) {
  const dlg = document.querySelector<HTMLDialogElement>('#drawer');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  const html = document.documentElement;
  const sheet = dlg.querySelector<HTMLElement>('.sheet')!;
  const scroller = dlg.querySelector<HTMLElement>('.dscroll')!;
  const body = dlg.querySelector<HTMLElement>('.dbody')!;
  const full = dlg.querySelector<HTMLAnchorElement>('.dfull')!;
  const hashOf = (slug: string) => `#project-${slug}`;
  const cache = new Map<string, HTMLElement>();
  let opener: HTMLElement | null = null;
  let pushed = false;
  let nav: { destroy(): void } | null = null;
  let article: HTMLElement | null = null;
  let token = 0;

  const demote = (root: HTMLElement) => {
    // the article was written as a page (h1, h2, h3); inside the Explorer page it sits one level lower
    for (const lvl of [3, 2, 1]) {
      root.querySelectorAll<HTMLElement>(`h${lvl}`).forEach((h) => {
        const n = document.createElement(`h${lvl + 1}`);
        n.innerHTML = h.innerHTML;
        for (const a of Array.from(h.attributes)) n.setAttribute(a.name, a.value);
        h.replaceWith(n);
      });
    }
  };

  async function fetchArticle(href: string): Promise<HTMLElement> {
    let art = cache.get(href);
    if (!art) {
      const res = await fetch(href, { credentials: 'omit' });
      if (!res.ok) throw new Error(String(res.status));
      const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
      const found = doc.querySelector<HTMLElement>('article.project');
      if (!found) throw new Error('no article');
      art = document.importNode(found, true);
      art.querySelector('.pback')?.remove();
      demote(art);
      cache.set(href, art);
    }
    return art.cloneNode(true) as HTMLElement;
  }

  async function open(link: HTMLAnchorElement, fromHash = false) {
    const href = link.href;
    const slug = link.dataset.project || '';
    const my = ++token;
    opener = link;
    body.innerHTML = '<p class="dload" role="status">Opening the case study…</p>';
    dlg!.setAttribute('aria-busy', 'true');
    dlg!.setAttribute('aria-label', link.dataset.title || 'Case study');
    full.href = href;
    scroller.scrollTop = 0;
    if (!dlg!.open) dlg!.showModal();
    void sheet.offsetWidth; // start the slide from its resting place
    dlg!.classList.add('open');
    if (!fromHash) { history.pushState({ drawer: slug }, '', hashOf(slug)); pushed = true; }
    try {
      const art = await fetchArticle(href);
      if (my !== token) return;
      body.replaceChildren(art);
      article = art;
      dlg!.removeAttribute('aria-label');
      dlg!.setAttribute('aria-labelledby', art.getAttribute('aria-labelledby') || '');
      dlg!.setAttribute('aria-busy', 'false');
      const foot = document.createElement('div');
      foot.className = 'dfoot';
      foot.innerHTML = '<button class="btn alt" type="button" data-close>Back to the roots</button>';
      art.append(foot);
      nav?.destroy();
      nav = initProjectNav(art, scroller);
      art.querySelector<HTMLElement>('.ptitle')?.focus({ preventScroll: true });
    } catch {
      if (my === token) location.href = href; // no fetch, no problem: the link is a normal link
    }
  }

  function finish() {
    dlg!.close();
    nav?.destroy(); nav = null; article = null;
    body.replaceChildren();
    if (!pushed && /^#project-/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
    pushed = false;
    opener?.focus({ preventScroll: true });
    onClose?.();
  }
  function closeNow() {
    token++;
    dlg!.classList.remove('open');
    const instant = html.dataset.motion === 'off' || getComputedStyle(sheet).transitionDuration === '0s';
    if (instant) { finish(); return; }
    let done = false;
    const end = () => { if (done) return; done = true; sheet.removeEventListener('transitionend', onEnd); finish(); };
    const onEnd = (e: TransitionEvent) => { if (e.target === sheet && e.propertyName === 'transform') end(); };
    sheet.addEventListener('transitionend', onEnd);
    window.setTimeout(end, 700);
  }
  const requestClose = () => { if (pushed) history.back(); else closeNow(); };

  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[data-project]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    open(a);
  });
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || (e.target as Element).closest('[data-close]')) { requestClose(); return; }
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (a && article && article.contains(a)) { e.preventDefault(); jumpTo(article, a.getAttribute('href')!.slice(1)); }
  });
  dlg.querySelector('.dclose')!.addEventListener('click', requestClose);
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); requestClose(); });
  window.addEventListener('popstate', () => {
    if (dlg.open) { pushed = false; closeNow(); return; }
    const m = location.hash.match(/^#project-(.+)$/);
    const a = m && document.querySelector<HTMLAnchorElement>(`a[data-project="${CSS.escape(m[1])}"]`);
    if (a) open(a, true);
  });
  // a shared link such as /explorer/#project-hailin opens the drawer straight away
  const m = location.hash.match(/^#project-(.+)$/);
  const first = m && document.querySelector<HTMLAnchorElement>(`a[data-project="${CSS.escape(m[1])}"]`);
  if (first) open(first, true);
}
