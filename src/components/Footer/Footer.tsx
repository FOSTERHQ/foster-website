import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { prefersReducedMotion } from '../../animations/animationUtils';
import { siteConfig } from '../../constants/siteConfig';
import {
  footerColumns,
  footerMeta,
  footerSocialLinks,
} from '../../data/footerData';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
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

export function Footer() {
  const { pathname, hash } = useLocation();
  const { scrollTo } = useSmoothScroll();
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(
    () =>
      typeof window === 'undefined' ||
      prefersReducedMotion() ||
      typeof IntersectionObserver === 'undefined',
  );

  /* SPA-safe reveal via IntersectionObserver (never desyncs across route height changes) */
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
      { threshold: 0.08 },
    );

    observer.observe(footerEl);
    return () => observer.disconnect();
  }, [isRevealed]);

  /* Cursor-reactive spotlight across the footer backdrop & architectural wordmark */
  useEffect(() => {
    const footerEl = footerRef.current;
    const wordmarkEl = wordmarkRef.current;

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

      if (wordmarkEl) {
        const wordmarkRect = wordmarkEl.getBoundingClientRect();
        wordmarkEl.style.setProperty(
          '--wordmark-cursor-x',
          `${clientX - wordmarkRect.left}px`,
        );
        wordmarkEl.style.setProperty(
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

    const handlePointerLeave = () => {
      footerEl.style.setProperty('--footer-cursor-active', '0');
    };

    footerEl.addEventListener('pointermove', handlePointerMove);
    footerEl.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      footerEl.removeEventListener('pointermove', handlePointerMove);
      footerEl.removeEventListener('pointerleave', handlePointerLeave);
      footerEl.style.removeProperty('--footer-cursor-active');
    };
  }, []);

  const handleBackToTop = () => {
    scrollTo(0);
  };

  const wordmarkText = siteConfig.name.toUpperCase();

  return (
    <footer
      ref={footerRef}
      className={`foster-footer surface-obsidian ${
        isRevealed ? 'is-revealed' : ''
      }`}
    >
      <div className="foster-footer__glow" aria-hidden="true" />

      <Container className="foster-footer__inner">
        <div className="foster-footer__top">
          <div className="foster-footer__brand">
            <Link
              to={siteConfig.routes.home}
              className="foster-footer__logo-link"
              aria-label={`${siteConfig.name} home`}
            >
              <Logo variant="light" size="md" alt="" loading="lazy" />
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
                  style={{ '--col-index': colIndex } as React.CSSProperties}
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
                            className={`foster-footer__link ${
                              isActive ? 'is-active' : ''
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
      </Container>

      <div
        ref={wordmarkRef}
        className="foster-footer__wordmark"
        aria-hidden="true"
      >
        <Container className="foster-footer__wordmark-container">
          <div className="foster-footer__wordmark-stage">
            <span className="foster-footer__wordmark-base">{wordmarkText}</span>
            <span className="foster-footer__wordmark-lit">{wordmarkText}</span>
          </div>
        </Container>
      </div>
    </footer>
  );
}
