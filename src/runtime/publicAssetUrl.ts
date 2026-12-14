/** Convert validated root-relative bundled paths to the Vite deployment base.
 * Development/tests keep root-relative URLs; production may live under a subpath.
 * Callers own path admission, not this presentation helper.
 */
export function publicAssetUrl(path: string, base = import.meta.env.PROD ? import.meta.env.BASE_URL : '/'): string {
  if (!path.startsWith('/') || path.startsWith('//')) throw new Error('Expected a bundled root-relative path');
  return `${base.endsWith('/') ? base : base + '/'}${path.slice(1)}`;
}
