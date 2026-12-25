import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { ScrollTrigger } from '../../animations/gsapConfig';
import { siteConfig } from '../../constants/siteConfig';
import {
  buildStructuredDataJsonLd,
  getRouteSeoMeta,
  socialPreviewImage,
} from '../../data/seoData';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { getLenisInstance } from '../../utils/scrollUtils';
import './ScrollToTop.css';

export interface ScrollToTopProps {
  showButton?: boolean;
}

const RING_RADIUS = 20;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const CROSS_ROUTE_HASH_TIMEOUT_MS = 3500;
const SAME_ROUTE_HASH_TIMEOUT_MS = 300;
const ROUTE_SETTLE_TIMEOUT_MS = 3000;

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
  const normalizedPath =
    pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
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

  const fullUrl = `${confirmedOrigin}${
    normalizedPath === '/' ? '/' : normalizedPath
  }`;
  let link = canonicalEl;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', fullUrl);
  upsertMetaTag('property', 'og:url', fullUrl);
}

function decodeHashId(hash: string): string {
  const raw = hash.slice(1);
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

export function ScrollToTop({ showButton = false }: ScrollToTopProps) {
  const { pathname, hash, key } = useLocation();
  const prevPathnameRef = useRef(pathname);
  const progressCircleRef = useRef<SVGCircleElement>(null);
  const { isScrolled } = useScrollPosition(320);
  const { scrollTo } = useSmoothScroll();

  /* Route SEO metadata & JSON-LD structured data sync */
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

  /* Route scroll restoration, hash navigation & Lenis/ScrollTrigger sync */
  useEffect(() => {
    const isCrossRoute = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    let rafId1 = 0;
    let rafId2 = 0;
    const startTime = performance.now();

    if (hash) {
      const targetId = decodeHashId(hash);
      if (isCrossRoute) {
        scrollTo(0, { immediate: true, force: true });
      }

      const timeoutMs = isCrossRoute
        ? CROSS_ROUTE_HASH_TIMEOUT_MS
        : SAME_ROUTE_HASH_TIMEOUT_MS;

      const attemptHashScroll = () => {
        const targetElement = targetId
          ? document.getElementById(targetId)
          : null;

        if (targetElement) {
          rafId2 = window.requestAnimationFrame(() => {
            getLenisInstance()?.resize();
            if (isCrossRoute) {
              ScrollTrigger.refresh();
            }
            scrollTo(targetElement, { force: true });
          });
          return;
        }

        if (performance.now() - startTime < timeoutMs) {
          rafId1 = window.requestAnimationFrame(attemptHashScroll);
        }
      };

      rafId1 = window.requestAnimationFrame(attemptHashScroll);

      return () => {
        window.cancelAnimationFrame(rafId1);
        window.cancelAnimationFrame(rafId2);
      };
    }

    scrollTo(0, { immediate: true, force: true });

    const waitForRouteSettle = () => {
      const isLoading = document.querySelector('.route-loader') !== null;

      if (isLoading && performance.now() - startTime < ROUTE_SETTLE_TIMEOUT_MS) {
        rafId1 = window.requestAnimationFrame(waitForRouteSettle);
        return;
      }

      rafId2 = window.requestAnimationFrame(() => {
        getLenisInstance()?.resize();
        ScrollTrigger.refresh();
      });
    };

    rafId1 = window.requestAnimationFrame(waitForRouteSettle);

    return () => {
      window.cancelAnimationFrame(rafId1);
      window.cancelAnimationFrame(rafId2);
    };
  }, [pathname, hash, key, scrollTo]);

  /* Zero-re-render SVG scroll-progress ring synced to scroll & resize */
  useEffect(() => {
    if (!showButton) return;

    const circleEl = progressCircleRef.current;
    if (!circleEl) return;

    let rafId = 0;

    const updateProgress = () => {
      const docEl = document.documentElement;
      const maxScroll = Math.max(docEl.scrollHeight - window.innerHeight, 0);
      const progress =
        maxScroll > 0
          ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1)
          : 0;
      const offset = RING_CIRCUMFERENCE * (1 - progress);
      circleEl.style.strokeDashoffset = offset.toFixed(2);
      rafId = 0;
    };

    const scheduleUpdate = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [showButton, pathname]);

  if (!showButton) {
    return null;
  }

  return (
    <button
      type="button"
      className={`scroll-to-top surface-obsidian ${
        isScrolled ? 'is-visible' : ''
      }`}
      aria-label="Scroll to top"
      aria-hidden={!isScrolled}
      tabIndex={isScrolled ? 0 : -1}
      onClick={() => scrollTo(0)}
    >
      <svg
        className="scroll-to-top__ring"
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <circle
          className="scroll-to-top__track"
          cx="22"
          cy="22"
          r={RING_RADIUS}
          strokeWidth="1.5"
        />
        <circle
          ref={progressCircleRef}
          className="scroll-to-top__progress"
          cx="22"
          cy="22"
          r={RING_RADIUS}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={RING_CIRCUMFERENCE}
        />
      </svg>

      <ArrowUp
        size={17}
        strokeWidth={1.85}
        className="scroll-to-top__icon"
        aria-hidden="true"
      />
    </button>
  );
}
