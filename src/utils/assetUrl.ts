/**
 * Resolves public asset paths cleanly for both local dev and GitHub Pages subpaths.
 */
export function assetUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const base = import.meta.env.BASE_URL || '/';
  return `${base.endsWith('/') ? base : `${base}/`}${cleanPath}`;
}
