import { createContext } from 'react';
import type Lenis from 'lenis';
import type {
  ScrollTarget,
  ScrollToTargetOptions,
} from '../utils/scrollUtils';

export interface SmoothScrollContextValue {
  lenis: Lenis | null;
  scrollTo: (target: ScrollTarget, options?: ScrollToTargetOptions) => boolean;
  lockScroll: () => void;
  unlockScroll: () => void;
  isSmoothEnabled: boolean;
}

export const SmoothScrollContext =
  createContext<SmoothScrollContextValue | null>(null);
