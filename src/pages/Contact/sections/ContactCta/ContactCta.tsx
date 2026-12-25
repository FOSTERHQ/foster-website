import { useEffect, useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { prefersReducedMotion } from '../../../../animations/animationUtils';
import { gsap } from '../../../../animations/gsapConfig';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../../../constants/siteConfig';
import { contactClosingCta } from '../../contactPageData';
import './ContactCta.css';

const MAX_TILT_X = 6;
const MAX_TILT_Y = 7;

export function ContactCta() {
  const sectionRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const markStageRef = useRef<HTMLDivElement>(null);
  const markCardRef = useRef<HTMLDivElement>(null);

  /* Coordinated ScrollTrigger reveal */
  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: 'power3.out',
          clearProps: 'opacity,transform',
        },
        scrollTrigger: {
          trigger: root,
          start: 'top 84%',
          once: true,
        },
      });

      timeline
        .from('[data-cta-reveal="banner"]', {
          opacity: 0,
          y: 20,
          duration: 0.52,
        })
        .from(
          '[data-cta-reveal="heading"]',
          {
            opacity: 0,
            y: 14,
            duration: 0.44,
          },
          '-=0.3',
        )
        .from(
          '[data-cta-reveal="actions"]',
          {
            opacity: 0,
            y: 12,
            duration: 0.4,
          },
          '-=0.28',
        )
        .from(
          '[data-cta-reveal="mark"]',
          {
            opacity: 0,
            y: 16,
            duration: 0.48,
          },
          '-=0.34',
        );
    }, root);

    return () => ctx.revert();
  }, []);

  /* Cursor-reactive banner spotlight & subtle 3D brand plaque tilt */
  useEffect(() => {
    const bannerEl = bannerRef.current;
    const markStageEl = markStageRef.current;
    const markCardEl = markCardRef.current;

    if (
      !bannerEl ||
      prefersReducedMotion() ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    let bannerRafId: number | null = null;
    let bannerClientX = 0;
    let bannerClientY = 0;

    const handleBannerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      bannerClientX = event.clientX;
      bannerClientY = event.clientY;

      if (bannerRafId === null) {
        bannerRafId = window.requestAnimationFrame(() => {
          const rect = bannerEl.getBoundingClientRect();
          bannerEl.style.setProperty(
            '--cta-cursor-x',
            `${bannerClientX - rect.left}px`,
          );
          bannerEl.style.setProperty(
            '--cta-cursor-y',
            `${bannerClientY - rect.top}px`,
          );
          bannerEl.style.setProperty('--cta-cursor-active', '1');
          bannerRafId = null;
        });
      }
    };

    const handleBannerLeave = () => {
      if (bannerRafId !== null) {
        window.cancelAnimationFrame(bannerRafId);
        bannerRafId = null;
      }
      bannerEl.style.setProperty('--cta-cursor-active', '0');
    };

    bannerEl.addEventListener('pointermove', handleBannerMove);
    bannerEl.addEventListener('pointerleave', handleBannerLeave);

    let cleanupMarkTilt: (() => void) | null = null;

    if (markStageEl && markCardEl) {
      const rotateXTo = gsap.quickTo(markCardEl, 'rotateX', {
        duration: 0.5,
        ease: 'power3.out',
      });
      const rotateYTo = gsap.quickTo(markCardEl, 'rotateY', {
        duration: 0.5,
        ease: 'power3.out',
      });

      let markRafId: number | null = null;
      let markClientX = 0;
      let markClientY = 0;

      const handleMarkMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        markClientX = event.clientX;
        markClientY = event.clientY;

        if (markRafId === null) {
          markRafId = window.requestAnimationFrame(() => {
            const rect = markStageEl.getBoundingClientRect();
            if (rect.width > 0 && rect.height > 0) {
              const relX = Math.min(
                Math.max((markClientX - rect.left) / rect.width, 0),
                1,
              );
              const relY = Math.min(
                Math.max((markClientY - rect.top) / rect.height, 0),
                1,
              );

              rotateXTo(-(relY - 0.5) * 2 * MAX_TILT_X);
              rotateYTo((relX - 0.5) * 2 * MAX_TILT_Y);

              markCardEl.style.setProperty(
                '--mark-glare-x',
                `${(relX * 100).toFixed(2)}%`,
              );
              markCardEl.style.setProperty(
                '--mark-glare-y',
                `${(relY * 100).toFixed(2)}%`,
              );
              markCardEl.style.setProperty('--mark-glare-active', '1');
            }
            markRafId = null;
          });
        }
      };

      const handleMarkLeave = () => {
        if (markRafId !== null) {
          window.cancelAnimationFrame(markRafId);
          markRafId = null;
        }
        rotateXTo(0);
        rotateYTo(0);
        markCardEl.style.setProperty('--mark-glare-active', '0');
      };

      markStageEl.addEventListener('pointermove', handleMarkMove);
      markStageEl.addEventListener('pointerleave', handleMarkLeave);

      cleanupMarkTilt = () => {
        if (markRafId !== null) {
          window.cancelAnimationFrame(markRafId);
        }
        markStageEl.removeEventListener('pointermove', handleMarkMove);
        markStageEl.removeEventListener('pointerleave', handleMarkLeave);
        gsap.set(markCardEl, { clearProps: 'transform' });
        markCardEl.style.removeProperty('--mark-glare-active');
      };
    }

    return () => {
      if (bannerRafId !== null) {
        window.cancelAnimationFrame(bannerRafId);
      }
      bannerEl.removeEventListener('pointermove', handleBannerMove);
      bannerEl.removeEventListener('pointerleave', handleBannerLeave);
      bannerEl.style.removeProperty('--cta-cursor-active');
      cleanupMarkTilt?.();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="contact-cta"
      aria-labelledby="contact-cta-heading"
    >
      <Container>
        <div
          ref={bannerRef}
          className="contact-cta__banner surface-obsidian"
          data-cta-reveal="banner"
        >
          <div className="contact-cta__glow" aria-hidden="true" />

          <div className="contact-cta__content">
            <div data-cta-reveal="heading">
              <SectionHeading
                id="contact-cta-heading"
                eyebrow={contactClosingCta.eyebrow}
                title={contactClosingCta.title}
                description={contactClosingCta.description}
                inverse
              />
            </div>

            <div className="contact-cta__actions" data-cta-reveal="actions">
              <Button
                to={siteConfig.routes.products}
                variant="light"
                size="lg"
                icon={
                  <ArrowRight
                    size={18}
                    strokeWidth={1.75}
                    className="contact-cta__arrow"
                  />
                }
                iconPosition="right"
              >
                Explore Products
              </Button>
              <Button
                to={siteConfig.routes.about}
                variant="outline"
                size="lg"
              >
                About FOSTER
              </Button>
            </div>
          </div>

          <div
            ref={markStageRef}
            className="contact-cta__mark-stage"
            data-cta-reveal="mark"
          >
            <div ref={markCardRef} className="contact-cta__mark">
              <div className="contact-cta__mark-surface" aria-hidden="true">
                <span className="contact-cta__mark-glare" />
                <span className="contact-cta__mark-rim" />
              </div>

              <div className="contact-cta__mark-logo">
                <Logo
                  variant="stacked-light"
                  size="md"
                  alt="FOSTER"
                  loading="lazy"
                />
              </div>

              <div className="contact-cta__mark-foot">
                <span className="contact-cta__mark-dot" aria-hidden="true" />
                <span className="contact-cta__mark-tagline">
                  {siteConfig.tagline}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
