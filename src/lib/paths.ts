/**
 * Prefix internal site paths with Astro's configured BASE_URL so links work
 * seamlessly on both subpath deployments (e.g. GitHub Pages /augus_securia/)
 * and root deployments (e.g. Cloudflare Pages /).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
}

/**
 * Format a Date or partial/full ISO date string (YYYY, YYYY-MM, YYYY-MM-DD)
 * without timezone shifting or fabricating missing month/day parts.
 */
export function formatDate(input: Date | string): string {
  if (typeof input === 'string') {
    const trimmed = input.trim();
    if (/^\d{4}(-\d{2}){0,2}$/.test(trimmed)) {
      return trimmed;
    }
  }
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) {
    return String(input);
  }
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Safely extract a clean hostname from a primary source URL for display.
 */
export function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}
