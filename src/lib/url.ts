const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
/** Prefix a site-relative path with the deploy base (GitHub Pages project path). */
export const u = (path = ''): string => base + path.replace(/^\//, '');
