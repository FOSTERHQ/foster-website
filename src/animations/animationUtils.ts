import { ANIMATION_DEFAULTS, gsap } from './gsapConfig';

export interface RevealAnimationOptions {
  y?: number;
  duration?: number;
  delay?: number;
  trigger?: gsap.DOMTarget;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function animateSectionReveal(
  target: gsap.DOMTarget,
  options: RevealAnimationOptions = {},
): () => void {
  if (prefersReducedMotion()) {
    return () => {};
  }

  const {
    y = 20,
    duration = ANIMATION_DEFAULTS.duration,
    delay = 0,
    trigger,
  } = options;

  const ctx = gsap.context(() => {
    gsap.fromTo(
      target,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration,
        delay,
        ease: ANIMATION_DEFAULTS.ease,
        scrollTrigger: trigger
          ? {
              trigger,
              start: ANIMATION_DEFAULTS.scrollTriggerStart,
              once: true,
            }
          : undefined,
      },
    );
  });

  return () => {
    ctx.revert();
  };
}
