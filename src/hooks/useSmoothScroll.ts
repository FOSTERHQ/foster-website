import { useContext } from 'react';
import { SmoothScrollContext } from '../context/smoothScrollContextObject';
import type { SmoothScrollContextValue } from '../context/smoothScrollContextObject';
import {
  getLenisInstance,
  lockScroll,
  scrollToTarget,
  unlockScroll,
} from '../utils/scrollUtils';

export function useSmoothScroll(): SmoothScrollContextValue {
  const ctx = useContext(SmoothScrollContext);
  if (ctx) {
    return ctx;
  }

  const lenis = getLenisInstance();
  return {
    lenis,
    scrollTo: scrollToTarget,
    lockScroll,
    unlockScroll,
    isSmoothEnabled: lenis !== null,
  };
}
