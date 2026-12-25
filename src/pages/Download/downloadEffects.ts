import { prefersReducedMotion } from '../../animations/animationUtils';
import { gsap } from '../../animations/gsapConfig';

export interface CursorVarsConfig {
  xProp: string;
  yProp: string;
  activeProp: string;
}

const DEFAULT_SURFACE_VARS: CursorVarsConfig = {
  xProp: '--surface-cursor-x',
  yProp: '--surface-cursor-y',
  activeProp: '--surface-cursor-active',
};

export function initDownloadSectionEffects(
  root: HTMLElement,
  heroCursorTarget?: HTMLElement | null,
): () => void {
  const cleanups: Array<() => void> = [];

  if (!prefersReducedMotion()) {
    const ctx = gsap.context(() => {
      const headers = gsap.utils.toArray<HTMLElement>(
        '[data-download-reveal="header"]',
        root,
      );
      headers.forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 16,
          duration: 0.48,
          ease: 'power3.out',
          clearProps: 'transform,opacity,willChange',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      const groups = gsap.utils.toArray<HTMLElement>(
        '[data-download-group]',
        root,
      );
      groups.forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>(
          '[data-download-reveal="item"]',
        );
        if (items.length === 0) return;

        gsap.from(items, {
          opacity: 0,
          y: 18,
          duration: 0.48,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,opacity,willChange',
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            once: true,
          },
        });
      });

      const singles = gsap.utils.toArray<HTMLElement>(
        '[data-download-reveal="single"]',
        root,
      );
      singles.forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 20,
          duration: 0.54,
          ease: 'power3.out',
          clearProps: 'transform,opacity,willChange',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, root);

    cleanups.push(() => ctx.revert());
  }

  if (
    !prefersReducedMotion() &&
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
  ) {
    const bindCursorTracker = (
      el: HTMLElement,
      vars: CursorVarsConfig = DEFAULT_SURFACE_VARS,
    ) => {
      let frameId: number | null = null;
      let latestX = 0;
      let latestY = 0;

      const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        const rect = el.getBoundingClientRect();
        latestX = event.clientX - rect.left;
        latestY = event.clientY - rect.top;

        if (frameId === null) {
          frameId = window.requestAnimationFrame(() => {
            el.style.setProperty(vars.xProp, `${latestX}px`);
            el.style.setProperty(vars.yProp, `${latestY}px`);
            el.style.setProperty(vars.activeProp, '1');
            frameId = null;
          });
        }
      };

      const handlePointerLeave = () => {
        el.style.setProperty(vars.activeProp, '0');
      };

      el.addEventListener('pointermove', handlePointerMove);
      el.addEventListener('pointerleave', handlePointerLeave);

      cleanups.push(() => {
        if (frameId !== null) {
          window.cancelAnimationFrame(frameId);
        }
        el.removeEventListener('pointermove', handlePointerMove);
        el.removeEventListener('pointerleave', handlePointerLeave);
        el.style.removeProperty(vars.activeProp);
      });
    };

    if (heroCursorTarget) {
      bindCursorTracker(heroCursorTarget, {
        xProp: '--download-cursor-x',
        yProp: '--download-cursor-y',
        activeProp: '--download-cursor-active',
      });
    }

    const surfaces = Array.from(
      root.querySelectorAll<HTMLElement>('[data-cursor-surface]'),
    );
    surfaces.forEach((surface) => bindCursorTracker(surface));
  }

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
