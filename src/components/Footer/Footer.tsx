import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { prefersReducedMotion } from '../../animations/animationUtils';
import { gsap, ScrollTrigger } from '../../animations/gsapConfig';
import { siteConfig } from '../../constants/siteConfig';
import {
  footerColumns,
  footerMeta,
  footerSocialLinks,
} from '../../data/footerData';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { getHeaderScrollOffset } from '../../utils/scrollUtils';
import { Container } from '../Container/Container';
import { Logo } from '../Logo/Logo';
import './Footer.css';

function isFooterLinkActive(
  pathname: string,
  hash: string,
  targetPath: string,
): boolean {
  const [targetPathname, targetHash] = targetPath.split('#');
  if (targetHash) {
    return pathname === targetPathname && hash === `#${targetHash}`;
  }
  return pathname === targetPathname;
}

const FOOTER_WORDMARK_PATH =
  'M52.58 1.21L52.58 18.37L21.56 18.37L21.56 32.01L44.44 32.01L44.44 48.40L21.56 48.40L21.56 78.76L0.00 78.76L0.00 1.21ZM101.75 79.53C94.49 79.53 87.82 77.83 81.73 74.42C75.64 71.01 70.82 66.28 67.27 60.23C63.71 54.18 61.93 47.34 61.93 39.71C61.93 32.08 63.71 25.25 67.27 19.20C70.82 13.15 75.64 8.43 81.73 5.06C87.82 1.69 94.49 0.00 101.75 0.00C109.08 0.00 115.78 1.69 121.83 5.06C127.88 8.43 132.66 13.15 136.18 19.20C139.70 25.25 141.46 32.08 141.46 39.71C141.46 47.34 139.70 54.18 136.18 60.23C132.66 66.28 127.86 71.01 121.77 74.42C115.68 77.83 109.01 79.53 101.75 79.53ZM101.75 59.51C107.25 59.51 111.60 57.71 114.79 54.12C117.98 50.53 119.57 45.72 119.57 39.71C119.57 33.55 117.98 28.69 114.79 25.14C111.60 21.58 107.25 19.80 101.75 19.80C96.18 19.80 91.81 21.58 88.66 25.14C85.51 28.69 83.93 33.55 83.93 39.71C83.93 45.80 85.51 50.62 88.66 54.18C91.81 57.73 96.18 59.51 101.75 59.51ZM182.38 79.53C173.36 79.53 165.95 77.38 160.16 73.10C154.37 68.81 151.25 62.66 150.81 54.67L173.80 54.67C174.02 57.38 174.83 59.36 176.22 60.61C177.61 61.86 179.41 62.48 181.61 62.48C183.59 62.48 185.22 61.99 186.51 61.00C187.79 60.01 188.43 58.63 188.43 56.87C188.43 54.60 187.37 52.84 185.24 51.59C183.11 50.34 179.67 48.95 174.90 47.41C169.84 45.72 165.75 44.09 162.64 42.52C159.52 40.94 156.81 38.63 154.50 35.59C152.19 32.54 151.03 28.56 151.03 23.65C151.03 18.66 152.28 14.39 154.77 10.84C157.26 7.28 160.71 4.58 165.11 2.75C169.51 0.92 174.50 0.00 180.07 0.00C189.09 0.00 196.30 2.11 201.69 6.32C207.08 10.54 209.95 16.46 210.32 24.09L186.89 24.09C186.82 21.74 186.10 19.98 184.75 18.81C183.39 17.64 181.65 17.05 179.52 17.05C177.91 17.05 176.59 17.53 175.56 18.48C174.53 19.43 174.02 20.79 174.02 22.55C174.02 24.02 174.59 25.28 175.73 26.35C176.86 27.41 178.27 28.33 179.96 29.10C181.65 29.87 184.14 30.84 187.44 32.01C192.35 33.70 196.41 35.37 199.60 37.02C202.79 38.67 205.54 40.98 207.85 43.95C210.16 46.92 211.31 50.67 211.31 55.22C211.31 59.84 210.16 63.98 207.85 67.65C205.54 71.32 202.20 74.21 197.84 76.34C193.47 78.47 188.32 79.53 182.38 79.53ZM283.91 1.21L283.91 18.37L263.23 18.37L263.23 78.76L241.67 78.76L241.67 18.37L221.21 18.37L221.21 1.21ZM314.82 18.48L314.82 31.13L339.57 31.13L339.57 47.52L314.82 47.52L314.82 61.49L342.87 61.49L342.87 78.76L293.26 78.76L293.26 1.21L342.87 1.21L342.87 18.48ZM393.14 78.76L377.74 50.16L375.43 50.16L375.43 78.76L353.87 78.76L353.87 1.21L387.86 1.21C394.09 1.21 399.37 2.29 403.70 4.46C408.03 6.62 411.29 9.59 413.49 13.37C415.69 17.14 416.79 21.38 416.79 26.07C416.79 31.35 415.34 35.99 412.44 39.99C409.55 43.98 405.31 46.82 399.74 48.51L417.23 78.76ZM375.43 35.42L386.10 35.42C389.03 35.42 391.23 34.72 392.70 33.33C394.17 31.94 394.90 29.92 394.90 27.28C394.90 24.79 394.15 22.83 392.65 21.40C391.14 19.97 388.96 19.25 386.10 19.25L375.43 19.25Z';

function FooterWatermarkLayer({ className }: { className: string }) {
  return (
    <svg
      className={className}
      width="418"
      height="80"
      viewBox="0 0 418 80"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path fill="#FFFFFF" d={FOOTER_WORDMARK_PATH} />
    </svg>
  );
}

export function Footer() {
  const { pathname, hash } = useLocation();
  const { scrollTo } = useSmoothScroll();
  const footerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const wordmarkStageRef = useRef<HTMLDivElement>(null);

  const [isRevealed, setIsRevealed] = useState(
    () =>
      typeof window === 'undefined' ||
      prefersReducedMotion() ||
      typeof IntersectionObserver === 'undefined',
  );

  const [isStickyActive, setIsStickyActive] = useState(false);

  /* Measure whether footer fits cleanly below fixed header on desktop/non-reduced-motion */
  useEffect(() => {
    const footerEl = footerRef.current;
    if (!footerEl || typeof window === 'undefined') {
      return;
    }

    const desktopMq = window.matchMedia('(min-width: 1024px)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const measureStickyEligibility = () => {
      const headerHeight = getHeaderScrollOffset(0);
      const fitsViewport =
        footerEl.offsetHeight > 0 &&
        footerEl.offsetHeight <= window.innerHeight - headerHeight - 8;
      const shouldStick =
        desktopMq.matches && !motionMq.matches && fitsViewport;

      setIsStickyActive((prev) => (prev === shouldStick ? prev : shouldStick));
    };

    const rafId = window.requestAnimationFrame(measureStickyEligibility);
    const resizeObserver = new ResizeObserver(measureStickyEligibility);
    resizeObserver.observe(footerEl);
    window.addEventListener('resize', measureStickyEligibility, { passive: true });
    desktopMq.addEventListener('change', measureStickyEligibility);
    motionMq.addEventListener('change', measureStickyEligibility);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', measureStickyEligibility);
      desktopMq.removeEventListener('change', measureStickyEligibility);
      motionMq.removeEventListener('change', measureStickyEligibility);
    };
  }, [pathname]);

  /* Apply curtain stacking on main and subtle GSAP ScrollTrigger depth during uncover */
  useLayoutEffect(() => {
    const footerEl = footerRef.current;
    const innerEl = innerRef.current;
    const wordmarkStageEl = wordmarkStageRef.current;
    const mainEl = footerEl?.previousElementSibling as HTMLElement | null;

    if (!footerEl || !innerEl || !mainEl || !isStickyActive) {
      mainEl?.classList.remove('main-layout__main--curtain');
      return;
    }

    mainEl.classList.add('main-layout__main--curtain');

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: mainEl,
          start: 'bottom bottom',
          end: () =>
            `bottom ${Math.max(0, window.innerHeight - footerEl.offsetHeight)}px`,
          scrub: true,
          invalidateOnRefresh: true,
          onRefresh: (self) => {
            if (document.documentElement.scrollHeight <= window.innerHeight + 2) {
              self.animation?.progress(1);
            }
          },
        },
      });

      tl.fromTo(
        innerEl,
        { y: -24, opacity: 0.72 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
        },
        0,
      );

      if (wordmarkStageEl) {
        tl.fromTo(
          wordmarkStageEl,
          { yPercent: -6 },
          {
            yPercent: 14,
            ease: 'none',
          },
          0,
        );
      }
    }, footerEl);

    const rafRefresh = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    const handleFooterFocusIn = (event: FocusEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const mainBottom = mainEl.getBoundingClientRect().bottom;
      const targetRect = target.getBoundingClientRect();
      const headerOffset = getHeaderScrollOffset(8);

      if (targetRect.top < Math.max(mainBottom, headerOffset)) {
        scrollTo('bottom', {
          immediate: prefersReducedMotion(),
          force: true,
        });
      }
    };

    footerEl.addEventListener('focusin', handleFooterFocusIn);

    return () => {
      window.cancelAnimationFrame(rafRefresh);
      footerEl.removeEventListener('focusin', handleFooterFocusIn);
      mainEl.classList.remove('main-layout__main--curtain');
      ctx.revert();
    };
  }, [isStickyActive, pathname, scrollTo]);

  /* SPA-safe reveal via IntersectionObserver (resilient across route height changes) */
  useEffect(() => {
    if (isRevealed) return;
    const footerEl = footerRef.current;
    if (!footerEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.02 },
    );

    observer.observe(footerEl);
    return () => observer.disconnect();
  }, [isRevealed]);

  /* Pixel-accurate cursor spotlight across the footer backdrop & wordmark */
  useEffect(() => {
    const footerEl = footerRef.current;
    const wordmarkStageEl = wordmarkStageRef.current;

    if (
      !footerEl ||
      prefersReducedMotion() ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    let frameId: number | null = null;
    let clientX = 0;
    let clientY = 0;

    const updateSpotlight = () => {
      const footerRect = footerEl.getBoundingClientRect();
      footerEl.style.setProperty(
        '--footer-cursor-x',
        `${clientX - footerRect.left}px`,
      );
      footerEl.style.setProperty(
        '--footer-cursor-y',
        `${clientY - footerRect.top}px`,
      );
      footerEl.style.setProperty('--footer-cursor-active', '1');

      if (wordmarkStageEl) {
        const wordmarkRect = wordmarkStageEl.getBoundingClientRect();
        wordmarkStageEl.style.setProperty(
          '--wordmark-cursor-x',
          `${clientX - wordmarkRect.left}px`,
        );
        wordmarkStageEl.style.setProperty(
          '--wordmark-cursor-y',
          `${clientY - wordmarkRect.top}px`,
        );
      }

      frameId = null;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      clientX = event.clientX;
      clientY = event.clientY;

      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateSpotlight);
      }
    };

    const handleDeactivate = () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
      footerEl.style.setProperty('--footer-cursor-active', '0');
    };

    footerEl.addEventListener('pointermove', handlePointerMove, {
      passive: true,
    });
    footerEl.addEventListener('pointerleave', handleDeactivate);
    window.addEventListener('blur', handleDeactivate);

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      footerEl.removeEventListener('pointermove', handlePointerMove);
      footerEl.removeEventListener('pointerleave', handleDeactivate);
      window.removeEventListener('blur', handleDeactivate);
      footerEl.style.removeProperty('--footer-cursor-active');
    };
  }, []);

  const handleBackToTop = () => {
    scrollTo(0);
  };

  return (
    <footer
      ref={footerRef}
      className={`foster-footer surface-obsidian ${
        isRevealed ? 'is-revealed' : ''
      } ${isStickyActive ? 'foster-footer--sticky' : ''}`}
    >
      <div className="foster-footer__glow" aria-hidden="true" />

      <Container className="foster-footer__inner">
        <div ref={innerRef} className="foster-footer__content">
        <div className="foster-footer__top">
          <div className="foster-footer__brand">
            <Link
              to={siteConfig.routes.home}
              className="foster-footer__logo-link"
              aria-label={`${siteConfig.name} home`}
            >
              <Logo variant="light" size="md" alt="" loading="eager" />
            </Link>

            <p className="foster-footer__description">
              {footerMeta.description}
            </p>

            <div className="foster-footer__tagline-pill">
              <span className="foster-footer__tagline-dot" aria-hidden="true" />
              <span className="foster-footer__tagline">
                {footerMeta.tagline}
              </span>
            </div>
          </div>

          <nav className="foster-footer__nav" aria-label="Footer navigation">
            <div className="foster-footer__columns">
              {footerColumns.map((column, colIndex) => (
                <div
                  key={column.heading}
                  className="foster-footer__column"
                  style={{ '--col-index': colIndex } as CSSProperties}
                >
                  <h2 className="foster-footer__heading">{column.heading}</h2>
                  <ul className="foster-footer__list">
                    {column.links.map((link) => {
                      const isActive = isFooterLinkActive(
                        pathname,
                        hash,
                        link.path,
                      );

                      return (
                        <li
                          key={`${column.heading}-${link.label}-${link.path}`}
                        >
                          <Link
                            to={link.path}
                            className={`foster-footer__link ${isActive ? 'is-active' : ''
                              }`}
                            aria-current={isActive ? 'page' : undefined}
                          >
                            <span className="foster-footer__link-label">
                              {link.label}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
        </div>

        <div className="foster-footer__bottom">
          <div className="foster-footer__legal">
            <p className="foster-footer__copyright">
              {footerMeta.getCopyright()}
            </p>
            {footerMeta.legalNote ? (
              <>
                <span className="foster-footer__sep" aria-hidden="true" />
                <p className="foster-footer__legal-note">
                  {footerMeta.legalNote}
                </p>
              </>
            ) : null}
          </div>

          <div className="foster-footer__bottom-actions">
            {footerSocialLinks.length > 0 ? (
              <ul
                className="foster-footer__social"
                aria-label="Verified social links"
              >
                {footerSocialLinks.map((item) => (
                  <li key={`${item.label}-${item.href}`}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="foster-footer__social-link"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.75}
                        className="foster-footer__social-icon"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}

            <button
              type="button"
              className="foster-footer__top-btn"
              onClick={handleBackToTop}
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp
                size={14}
                strokeWidth={1.75}
                className="foster-footer__top-icon"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
        </div>
      </Container>

      <div className="foster-footer__wordmark" aria-hidden="true">
        <Container className="foster-footer__wordmark-container">
          <div
            ref={wordmarkStageRef}
            className="foster-footer__wordmark-stage"
          >
            <FooterWatermarkLayer className="foster-footer__wordmark-base" />
            <FooterWatermarkLayer className="foster-footer__wordmark-lit" />
          </div>
        </Container>
      </div>
    </footer>
  );
}
