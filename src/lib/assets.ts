/**
 * Resolves static assets in `public/` cleanly across local dev, custom domains,
 * and GitHub Pages subpath deployments (`NEXT_PUBLIC_BASE_PATH`).
 */
export function resolveAssetUrl(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}
