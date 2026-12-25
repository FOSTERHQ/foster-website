import {
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';
import type { ReactNode } from 'react';
import Lenis from 'lenis';
import { prefersReducedMotion } from '../animations/animationUtils';
import { gsap, ScrollTrigger } from '../animations/gsapConfig';
import {
  getLenisInstance,
  lockScroll,
  registerLenisInstance,
  scrollToTarget,
  subscribeLenis,
  unlockScroll,
} from '../utils/scrollUtils';
import {
  SmoothScrollContext,
} from './smoothScrollContextObject';
import type { SmoothScrollContextValue } from './smoothScrollContextObject';

export interface SmoothScrollProviderProps {
  children: ReactNode;
}

const getServerSnapshot = () => null;

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const [reducedMotion, setReducedMotion] = useState(() =>
    prefersReducedMotion(),
  );
  const lenisInstance = useSyncExternalStore(
    subscribeLenis,
    getLenisInstance,
    getServerSnapshot,
  );

  /* Track OS reduced-motion changes dynamically */
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function'
    ) {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  /* Initialize Lenis + GSAP ticker synchronization when motion is permitted */
  useEffect(() => {
    if (typeof window === 'undefined' || reducedMotion) {
      registerLenisInstance(null);
      return;
    }

    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 0.95,
      smoothWheel: true,
      syncTouch: false,
      anchors: false,
      autoRaf: false,
      respectReducedMotion: true,
    });

    registerLenisInstance(lenis);

    const handleLenisScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', handleLenisScroll);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    /* Keep Lenis dimensions and ScrollTrigger coordinates synced across lazy route mounts & accordions */
    let resizeRaf = 0;
    let lastHeight = document.documentElement.scrollHeight;
    const resizeObserver = new ResizeObserver(() => {
      if (resizeRaf) return;
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = 0;
        const nextHeight = document.documentElement.scrollHeight;
        if (nextHeight !== lastHeight) {
          lastHeight = nextHeight;
          lenis.resize();
          ScrollTrigger.refresh();
        }
      });
    });
    resizeObserver.observe(document.body);

    return () => {
      if (resizeRaf) {
        window.cancelAnimationFrame(resizeRaf);
      }
      resizeObserver.disconnect();
      gsap.ticker.remove(onTick);
      lenis.off('scroll', handleLenisScroll);
      lenis.destroy();
      registerLenisInstance(null);
      document.documentElement.classList.remove(
        'lenis',
        'lenis-smooth',
        'lenis-stopped',
      );
    };
  }, [reducedMotion]);

  const value = useMemo<SmoothScrollContextValue>(
    () => ({
      lenis: reducedMotion ? null : lenisInstance,
      scrollTo: scrollToTarget,
      lockScroll,
      unlockScroll,
      isSmoothEnabled: !reducedMotion && lenisInstance !== null,
    }),
    [lenisInstance, reducedMotion],
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
