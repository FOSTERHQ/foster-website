import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { prefersReducedMotion } from '../../animations/animationUtils';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import './ScrollToTop.css';

export interface ScrollToTopProps {
  showButton?: boolean;
}

export function ScrollToTop({ showButton = false }: ScrollToTopProps) {
  const { pathname } = useLocation();
  const { isScrolled } = useScrollPosition(320);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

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
