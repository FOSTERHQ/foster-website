import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isRegistered = false;

export function registerGsapPlugins(): void {
  if (!isRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({
      ignoreMobileResize: true,
    });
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
  duration: 0.65,
  ease: 'power3.out',
  stagger: 0.08,
  scrollTriggerStart: 'top 92%',
} as const;

export { gsap, ScrollTrigger };
