import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import type { Plugin } from 'vite';

interface RouteEntry {
  path: string;
  title: string;
  description: string;
  robots: string;
  ogType: string;
  schemaType: string;
  changefreq: string;
  priority: string;
}

interface SeoManifest {
  routes: RouteEntry[];
  notFound?: {
    title: string;
    description: string;
    robots: string;
  };
}

function escapeHtmlAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function fosterSeoBuildPlugin(): Plugin {
  return {
    name: 'foster-seo-static-shells',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve('dist');
      const indexHtmlPath = path.join(distDir, 'index.html');
      const manifestPath = path.resolve('src/constants/seoRoutes.json');

      if (!fs.existsSync(indexHtmlPath) || !fs.existsSync(manifestPath)) {
        return;
      }

      const rawTemplate = fs.readFileSync(indexHtmlPath, 'utf8');
      const manifest = JSON.parse(
        fs.readFileSync(manifestPath, 'utf8'),
      ) as SeoManifest;
      const confirmedOrigin = (
        process.env.VITE_SITE_URL ||
        (process.env.VERCEL_PROJECT_PRODUCTION_URL
          ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
          : process.env.VERCEL_URL
            ? `https://${process.env.VERCEL_URL}`
            : '')
      )
        .trim()
        .replace(/\/+$/, '');

      for (const route of manifest.routes) {
        let html = rawTemplate
          .replace(/<title>.*?<\/title>/, `<title>${escapeHtmlAttr(route.title)}</title>`)
          .replace(
            /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
            `<meta name="description" content="${escapeHtmlAttr(route.description)}" />`,
          )
          .replace(
            /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:title" content="${escapeHtmlAttr(route.title)}" />`,
          )
          .replace(
            /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
            `<meta property="og:description" content="${escapeHtmlAttr(route.description)}" />`,
          )
          .replace(
            /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
            `<meta name="twitter:title" content="${escapeHtmlAttr(route.title)}" />`,
          )
          .replace(
            /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
            `<meta name="twitter:description" content="${escapeHtmlAttr(route.description)}" />`,
          );

        const canonicalUrl = confirmedOrigin
          ? `${confirmedOrigin}${route.path === '/' ? '/' : route.path}`
          : '';
        const extraHeadLines: string[] = [];

        if (canonicalUrl) {
          html = html
            .replaceAll(
              'content="/favicon/foster-favicon-256px.png"',
              `content="${escapeHtmlAttr(`${confirmedOrigin}/favicon/foster-favicon-256px.png`)}"`,
            );
          extraHeadLines.push(
            `    <link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`,
            `    <meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`,
          );
        }

        if (route.path === '/') {
          const homeGraph: Record<string, unknown> = {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Organization',
                name: 'FOSTER',
                slogan: 'Work better. Grow together.',
                description:
                  'A communication and collaboration platform that brings conversations, teams and work into one connected environment.',
                ...(confirmedOrigin
                  ? {
                      url: confirmedOrigin,
                      logo: `${confirmedOrigin}/favicon/foster-favicon-256px.png`,
                    }
                  : {}),
              },
              {
                '@type': 'WebSite',
                name: 'FOSTER',
                description: route.description,
                ...(confirmedOrigin ? { url: `${confirmedOrigin}/` } : {}),
              },
              {
                '@type': 'SoftwareApplication',
                name: 'FOSTER Desktop',
                applicationCategory: 'BusinessApplication',
                operatingSystem: 'Windows (Planned)',
                description:
                  'A communication and collaboration platform that brings conversations, teams and work into one connected environment.',
              },
            ],
          };
          extraHeadLines.push(
            `    <script id="foster-structured-data" type="application/ld+json">${JSON.stringify(homeGraph)}</script>`,
          );
        }

        if (extraHeadLines.length > 0) {
          html = html.replace('</head>', `${extraHeadLines.join('\n')}\n  </head>`);
        }

        if (route.path === '/') {
          fs.writeFileSync(indexHtmlPath, html, 'utf8');
        } else {
          const subDir = path.join(distDir, route.path.slice(1));
          fs.mkdirSync(subDir, { recursive: true });
          fs.writeFileSync(path.join(subDir, 'index.html'), html, 'utf8');
        }
      }

      const notFoundMeta = manifest.notFound ?? {
        title: 'Page Not Found — FOSTER',
        description:
          'The page you requested could not be found on the FOSTER website.',
        robots: 'noindex, nofollow',
      };
      const notFoundHtml = rawTemplate
        .replace(/<title>.*?<\/title>/, `<title>${escapeHtmlAttr(notFoundMeta.title)}</title>`)
        .replace(
          /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
          `<meta name="robots" content="${escapeHtmlAttr(notFoundMeta.robots)}" />`,
        )
        .replace(
          /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
          `<meta name="description" content="${escapeHtmlAttr(notFoundMeta.description)}" />`,
        );
      fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

      if (confirmedOrigin) {
        const robotsPath = path.join(distDir, 'robots.txt');
        const sitemapUrl = `${confirmedOrigin}/sitemap.xml`;
        fs.writeFileSync(
          robotsPath,
          `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`,
          'utf8',
        );

        const urlsXml = manifest.routes
          .map(
            (r) =>
              `  <url>\n    <loc>${confirmedOrigin}${r.path === '/' ? '/' : r.path}</loc>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`,
          )
          .join('\n');
        fs.writeFileSync(
          path.join(distDir, 'sitemap.xml'),
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`,
          'utf8',
        );
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), fosterSeoBuildPlugin()],
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('gsap')) {
              return 'vendor-gsap';
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons';
            }
            if (
              id.includes('react-router') ||
              id.includes('react-dom') ||
              id.includes('react')
            ) {
              return 'vendor-react';
            }
          }
        },
      },
    },
  },
});
