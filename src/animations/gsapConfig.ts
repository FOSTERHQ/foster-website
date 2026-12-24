import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isRegistered = false;

export function registerGsapPlugins(): void {
  if (!isRegistered) {
    gsap.registerPlugin(ScrollTrigger);
    isRegistered = true;
  }
}

registerGsapPlugins();

export const ANIMATION_DEFAULTS = {
  duration: 0.7,
  ease: 'power2.out',
  stagger: 0.1,
  scrollTriggerStart: 'top 85%',
} as const;

export { gsap, ScrollTrigger };
