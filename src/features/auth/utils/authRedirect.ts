import { siteConfig } from '../../../constants/siteConfig';

const APPROVED_INTERNAL_PATHS: ReadonlySet<string> = new Set([
  siteConfig.routes.home,
  siteConfig.routes.download,
  siteConfig.routes.products,
  siteConfig.routes.features,
  siteConfig.routes.solutions,
  siteConfig.routes.resources,
  siteConfig.routes.changelog,
  siteConfig.routes.roadmap,
  siteConfig.routes.about,
  siteConfig.routes.contact,
  siteConfig.routes.privacyPolicy,
  siteConfig.routes.termsOfService,
  siteConfig.routes.cookiePolicy,
  '/auth/authenticated',
  '/auth/verify-email',
  '/auth/login',
  '/auth/register',
]);

export const DEFAULT_AUTHENTICATED_ROUTE = '/auth/authenticated';

/**
 * Strictly validates an internal post-authentication redirect destination.
 * Rejects protocol-relative URLs, external schemes, backslashes, and unapproved paths.
 */
export function sanitizeReturnTo(
  candidate: string | null | undefined,
  fallback: string = DEFAULT_AUTHENTICATED_ROUTE,
): string {
  if (!candidate) return fallback;
  const trimmed = candidate.trim();
  if (!trimmed.startsWith('/')) return fallback;
  if (trimmed.startsWith('//') || trimmed.startsWith('/\\')) return fallback;
  if (/[\r\n\t\0\\]/.test(trimmed)) return fallback;

  let parsed: URL;
  try {
    parsed = new URL(trimmed, 'https://foster.local');
  } catch {
    return fallback;
  }

  if (parsed.origin !== 'https://foster.local') {
    return fallback;
  }

  const normalizedPath = parsed.pathname.replace(/\/+$/, '') || '/';
  if (!APPROVED_INTERNAL_PATHS.has(normalizedPath)) {
    return fallback;
  }

  return `${normalizedPath}${parsed.search}${parsed.hash}`;
}
