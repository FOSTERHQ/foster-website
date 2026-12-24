import seoRoutesManifest from '../constants/seoRoutes.json';
import { siteConfig } from '../constants/siteConfig';

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  robots: string;
  ogType: string;
  schemaType: 'WebSite' | 'WebPage' | 'AboutPage' | 'ContactPage';
  changefreq: string;
  priority: string;
}

const routeMetaMap = new Map<string, RouteSeoMeta>(
  seoRoutesManifest.routes.map((entry) => [entry.path, entry as RouteSeoMeta]),
);

export const socialPreviewImage = {
  path: '/favicon/foster-favicon-256px.png',
  width: '256',
  height: '256',
  type: 'image/png',
  alt: `${siteConfig.name} mark`,
} as const;

export function getRouteSeoMeta(pathname: string): {
  meta: Omit<RouteSeoMeta, 'path' | 'ogType' | 'schemaType' | 'changefreq' | 'priority'> & {
    ogType: string;
    schemaType?: RouteSeoMeta['schemaType'];
  };
  isNotFound: boolean;
} {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const matched = routeMetaMap.get(normalized);

  if (matched) {
    return {
      meta: matched,
      isNotFound: false,
    };
  }

  return {
    meta: {
      title: seoRoutesManifest.notFound.title,
      description: seoRoutesManifest.notFound.description,
      robots: seoRoutesManifest.notFound.robots,
      ogType: 'website',
    },
    isNotFound: true,
  };
}

export function buildStructuredDataJsonLd(
  pathname: string,
  meta: ReturnType<typeof getRouteSeoMeta>['meta'],
): Record<string, unknown> {
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const pageUrl = siteConfig.siteUrl
    ? `${siteConfig.siteUrl}${normalizedPath === '/' ? '/' : normalizedPath}`
    : undefined;

  const baseOrg: Record<string, unknown> = {
    '@type': 'Organization',
    name: siteConfig.name,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
  };

  if (siteConfig.siteUrl) {
    baseOrg.url = siteConfig.siteUrl;
    baseOrg.logo = `${siteConfig.siteUrl}${socialPreviewImage.path}`;
  }

  if (normalizedPath === siteConfig.routes.home) {
    const websiteNode: Record<string, unknown> = {
      '@type': 'WebSite',
      name: siteConfig.name,
      description: meta.description,
    };

    if (siteConfig.siteUrl) {
      websiteNode.url = `${siteConfig.siteUrl}/`;
    }

    const softwareNode: Record<string, unknown> = {
      '@type': 'SoftwareApplication',
      name: `${siteConfig.name} Desktop`,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Windows (Planned)',
      description: siteConfig.description,
    };

    return {
      '@context': 'https://schema.org',
      '@graph': [baseOrg, websiteNode, softwareNode],
    };
  }

  const pageNode: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': meta.schemaType ?? 'WebPage',
    name: meta.title,
    description: meta.description,
  };

  if (pageUrl) {
    pageNode.url = pageUrl;
  }

  return pageNode;
}
