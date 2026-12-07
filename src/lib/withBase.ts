/** Prefix a site path for Astro `base` (e.g. GitHub Pages project site). */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  if (path.startsWith('/#')) {
    return `${base.replace(/\/$/, '')}${path}`;
  }
  if (path.startsWith('/')) {
    return `${base}${path.slice(1)}`;
  }
  return `${base}${path}`;
}