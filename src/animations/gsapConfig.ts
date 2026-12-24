import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isRegistered = false;

export function registerGsapPlugins(): void {
  if (!isRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    isRegistered = true;

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }
  }
}

registerGsapPlugins();

export const ANIMATION_DEFAULTS = {
  duration: 0.7,
  ease: 'power2.out',
  stagger: 0.1,
  scrollTriggerStart: 'top 92%',
} as const;

export { gsap, ScrollTrigger };
