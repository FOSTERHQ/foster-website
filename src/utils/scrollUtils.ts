import type Lenis from 'lenis';
import { prefersReducedMotion } from '../animations/animationUtils';

export type ScrollTarget = string | HTMLElement | number;

export interface ScrollToTargetOptions {
  /** Additional pixel clearance below sticky header (defaults to 14px) */
  extraOffset?: number;
  /** Explicit pixel offset override (negative scrolls above target) */
  offset?: number;
  /** Skip smooth interpolation and jump immediately */
  immediate?: boolean;
  /** Custom Lenis scroll duration in seconds */
  duration?: number;
  /** Lock user input during programmatic scroll */
  lock?: boolean;
  /** Execute scroll even while Lenis is stopped */
  force?: boolean;
  /** Callback invoked when scroll settles */
  onComplete?: () => void;
}

const DEFAULT_HEADER_HEIGHT = 72;
const DEFAULT_EXTRA_OFFSET = 14;

let activeLenis: Lenis | null = null;
let scrollLockCount = 0;
const lenisListeners = new Set<() => void>();

export function subscribeLenis(listener: () => void): () => void {
  lenisListeners.add(listener);
  return () => {
    lenisListeners.delete(listener);
  };
}

export function registerLenisInstance(instance: Lenis | null): void {
  activeLenis = instance;

  if (instance) {
    if (scrollLockCount > 0) {
      instance.stop();
      document.documentElement.classList.add('lenis-stopped');
    } else {
      document.documentElement.classList.remove('lenis-stopped');
    }
  }

  lenisListeners.forEach((listener) => {
    listener();
  });
}

export function getLenisInstance(): Lenis | null {
  return activeLenis;
}

export function getHeaderScrollOffset(
  extraOffset = DEFAULT_EXTRA_OFFSET,
): number {
  if (typeof window === 'undefined') {
    return DEFAULT_HEADER_HEIGHT + extraOffset;
  }

  const rawHeader = getComputedStyle(document.documentElement)
    .getPropertyValue('--header-height')
    .trim();
  const parsed = Number.parseFloat(rawHeader);
  const headerHeight =
    Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_HEADER_HEIGHT;

  return headerHeight + extraOffset;
}

function resolveElement(target: string | HTMLElement): HTMLElement | null {
  if (target instanceof HTMLElement) {
    return target;
  }

  const trimmed = target.trim();
  if (!trimmed || trimmed === '#' || trimmed === 'top' || trimmed === '#top') {
    return null;
  }

  if (trimmed.startsWith('#')) {
    return document.getElementById(trimmed.slice(1));
  }

  return (
    document.getElementById(trimmed) ??
    document.querySelector<HTMLElement>(trimmed)
  );
}

export function scrollToTarget(
  target: ScrollTarget,
  options: ScrollToTargetOptions = {},
): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  const {
    extraOffset = DEFAULT_EXTRA_OFFSET,
    offset,
    immediate = false,
    duration,
    lock = false,
    force = false,
    onComplete,
  } = options;

  const isImmediate = immediate || prefersReducedMotion();
  const lenis = activeLenis;

  /* Numeric target, top shorthand, or bottom shorthand */
  if (
    typeof target === 'number' ||
    target === 'top' ||
    target === '#' ||
    target === '#top' ||
    target === 'bottom' ||
    target === 'end'
  ) {
    const numericPos =
      typeof target === 'number'
        ? target
        : target === 'bottom' || target === 'end'
          ? Math.max(
              0,
              document.documentElement.scrollHeight - window.innerHeight
            )
          : 0;

    if (lenis) {
      if (
        Math.abs(window.scrollY - lenis.animatedScroll) > 1 ||
        (!lenis.isScrolling && Math.abs(window.scrollY - lenis.targetScroll) > 1)
      ) {
        lenis.reset();
      }

      lenis.scrollTo(numericPos, {
        offset: offset ?? 0,
        immediate: isImmediate,
        duration,
        lock,
        force,
        onComplete: onComplete ? () => onComplete() : undefined,
      });
    } else {
      window.scrollTo({
        top: Math.max(0, numericPos + (offset ?? 0)),
        behavior: isImmediate ? 'instant' : 'smooth',
      });
      onComplete?.();
    }

    return true;
  }

  const element = resolveElement(target);
  if (!element) {
    return false;
  }

  const totalClearance = getHeaderScrollOffset(extraOffset);

  if (lenis) {
    /* Lenis subtracts CSS scrollMarginTop internally; adjust cleanly to avoid double offset */
    const cssMargin = Number.parseFloat(
      getComputedStyle(element).scrollMarginTop,
    );
    const existingMargin = Number.isFinite(cssMargin) ? cssMargin : 0;
    const lenisOffset =
      offset !== undefined ? offset : existingMargin - totalClearance;

    lenis.scrollTo(element, {
      offset: lenisOffset,
      immediate: isImmediate,
      duration,
      lock,
      force,
      onComplete: onComplete ? () => onComplete() : undefined,
    });
  } else {
    const rect = element.getBoundingClientRect();
    const targetTop =
      offset !== undefined
        ? rect.top + window.scrollY + offset
        : rect.top + window.scrollY - totalClearance;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: isImmediate ? 'instant' : 'smooth',
    });
    onComplete?.();
  }

  return true;
}

export function lockScroll(): void {
  scrollLockCount += 1;
  if (typeof document !== 'undefined') {
    document.documentElement.classList.add('lenis-stopped');
  }
  activeLenis?.stop();
}

export function unlockScroll(): void {
  scrollLockCount = Math.max(0, scrollLockCount - 1);
  if (scrollLockCount === 0) {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.remove('lenis-stopped');
    }
    activeLenis?.start();
  }
}
