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
        clearProps: 'opacity,transform',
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

export function animateStaggeredReveal(
  scope: HTMLElement,
  selector: string,
  trigger?: gsap.DOMTarget,
): () => void {
  if (prefersReducedMotion() || !scope.querySelector(selector)) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    gsap.from(selector, {
      opacity: 0,
      y: 20,
      duration: 0.55,
      stagger: 0.1,
      ease: ANIMATION_DEFAULTS.ease,
      clearProps: 'opacity,transform',
      scrollTrigger: {
        trigger: trigger ?? scope,
        start: 'top 95%',
        once: true,
        invalidateOnRefresh: true,
      },
    });
  }, scope);

  return () => {
    ctx.revert();
  };
}

export function animatePanelFade(target: HTMLElement): () => void {
  if (prefersReducedMotion()) {
    return () => {};
  }

  const ctx = gsap.context(() => {
    gsap.from(target, {
      opacity: 0.35,
      y: 6,
      duration: 0.22,
      ease: ANIMATION_DEFAULTS.ease,
      clearProps: 'opacity,transform',
    });
  }, target);

  return () => {
    ctx.revert();
  };
}
