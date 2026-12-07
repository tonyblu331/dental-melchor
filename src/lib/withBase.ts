/** Prefix a site path for Astro `base` (e.g. GitHub Pages project site). */
export function withBase(path: string): string {
  const raw = import.meta.env.BASE_URL || '/';
  const base = raw.endsWith('/') ? raw : `${raw}/`;
  if (path.startsWith('/#')) {
    return `${base.slice(0, -1)}${path}`;
  }
  const normalized = path.startsWith('/') ? path.slice(1) : path;
  return `${base}${normalized}`;
}