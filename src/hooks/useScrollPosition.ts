import { useEffect, useState } from 'react';

export interface ScrollPosition {
  scrollY: number;
  isScrolled: boolean;
}

export function useScrollPosition(threshold = 16): ScrollPosition {
  const [scrollY, setScrollY] = useState<number>(() =>
    typeof window !== 'undefined' ? window.scrollY : 0,
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return {
    scrollY,
    isScrolled: scrollY > threshold,
  };
}
