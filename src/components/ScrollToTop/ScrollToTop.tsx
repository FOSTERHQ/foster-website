import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { prefersReducedMotion } from '../../animations/animationUtils';
import { ScrollTrigger } from '../../animations/gsapConfig';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import './ScrollToTop.css';

export interface ScrollToTopProps {
  showButton?: boolean;
}

export function ScrollToTop({ showButton = false }: ScrollToTopProps) {
  const { pathname, hash, key } = useLocation();
  const prevPathnameRef = useRef(pathname);
  const { isScrolled } = useScrollPosition(320);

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
