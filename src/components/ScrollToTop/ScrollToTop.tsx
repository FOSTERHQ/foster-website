import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { prefersReducedMotion } from '../../animations/animationUtils';
import { ScrollTrigger } from '../../animations/gsapConfig';
import { siteConfig } from '../../constants/siteConfig';
import {
  buildStructuredDataJsonLd,
  getRouteSeoMeta,
  socialPreviewImage,
} from '../../data/seoData';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import './ScrollToTop.css';

export interface ScrollToTopProps {
  showButton?: boolean;
}

function upsertMetaTag(
  selectorAttr: 'name' | 'property',
  attrValue: string,
  content: string,
) {
  let el = document.querySelector<HTMLMetaElement>(
    `meta[${selectorAttr}="${attrValue}"]`,
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(selectorAttr, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function syncCanonicalAndOgUrl(pathname: string, isNotFound: boolean) {
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const confirmedOrigin = siteConfig.siteUrl;
  const canonicalEl = document.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  const ogUrlEl = document.querySelector<HTMLMetaElement>(
    'meta[property="og:url"]',
  );

  if (!confirmedOrigin || isNotFound) {
    canonicalEl?.remove();
    ogUrlEl?.remove();
    return;
  }

  const fullUrl = `${confirmedOrigin}${normalizedPath === '/' ? '/' : normalizedPath}`;
  let link = canonicalEl;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', fullUrl);
  upsertMetaTag('property', 'og:url', fullUrl);
}

export function ScrollToTop({ showButton = false }: ScrollToTopProps) {
  const { pathname, hash, key } = useLocation();
  const prevPathnameRef = useRef(pathname);
  const { isScrolled } = useScrollPosition(320);

  useEffect(() => {
    const { meta, isNotFound } = getRouteSeoMeta(pathname);
    document.title = meta.title;

    upsertMetaTag('name', 'description', meta.description);
    upsertMetaTag('name', 'robots', meta.robots);
    upsertMetaTag('property', 'og:type', meta.ogType);
    upsertMetaTag('property', 'og:title', meta.title);
    upsertMetaTag('property', 'og:description', meta.description);
    upsertMetaTag('name', 'twitter:title', meta.title);
    upsertMetaTag('name', 'twitter:description', meta.description);

    const resolvedOgImage = siteConfig.siteUrl
      ? `${siteConfig.siteUrl}${socialPreviewImage.path}`
      : socialPreviewImage.path;
    upsertMetaTag('property', 'og:image', resolvedOgImage);
    upsertMetaTag('name', 'twitter:image', resolvedOgImage);

    syncCanonicalAndOgUrl(pathname, isNotFound);

    const existingJsonLd = document.getElementById('foster-structured-data');
    if (isNotFound) {
      existingJsonLd?.remove();
    } else {
      const schemaPayload = JSON.stringify(
        buildStructuredDataJsonLd(pathname, meta),
      );
      let scriptEl = existingJsonLd as HTMLScriptElement | null;
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = 'foster-structured-data';
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = schemaPayload;
    }
  }, [pathname]);

  useEffect(() => {
    const isCrossRoute = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    let rafId1 = 0;
    let rafId2 = 0;

    if (hash) {
      const targetId = hash.slice(1);
      const scrollBehavior: ScrollBehavior =
        isCrossRoute || prefersReducedMotion() ? 'instant' : 'smooth';

      if (isCrossRoute) {
        rafId1 = requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          const targetElement = document.getElementById(targetId);
          targetElement?.scrollIntoView({
            behavior: 'instant',
            block: 'start',
          });

          rafId2 = requestAnimationFrame(() => {
            const alignedTarget = document.getElementById(targetId);
            alignedTarget?.scrollIntoView({
              behavior: 'instant',
              block: 'start',
            });
          });
        });
      } else {
        const targetElement = document.getElementById(targetId);
        targetElement?.scrollIntoView({
          behavior: scrollBehavior,
          block: 'start',
        });
      }

      return () => {
        cancelAnimationFrame(rafId1);
        cancelAnimationFrame(rafId2);
      };
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
    rafId1 = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId1);
    };
  }, [pathname, hash, key]);

  if (!showButton || !isScrolled) {
    return null;
  }

  return (
    <button
      type="button"
      className="scroll-to-top"
      aria-label="Scroll to top"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        })
      }
    >
      <ArrowUp size={20} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
