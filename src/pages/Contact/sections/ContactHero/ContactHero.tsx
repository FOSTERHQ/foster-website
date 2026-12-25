import { useLayoutEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../../../animations/animationUtils';
import { gsap } from '../../../../animations/gsapConfig';
import { Container } from '../../../../components/Container/Container';
import { DotGridBackground } from '../../../../components/DotGridBackground/DotGridBackground';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { TiltCard } from '../../../../components/TiltCard/TiltCard';
import { contactHeroData } from '../../contactPageData';
import './ContactHero.css';

export function ContactHero() {
  const heroRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-contact-hero]', {
        opacity: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity,willChange',
      });
    }, heroEl);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="contact-hero"
      aria-labelledby="contact-hero-heading"
    >
      <DotGridBackground mask="radial" />

      <Container className="contact-hero__inner">
        <div className="contact-hero__grid">
          <div className="contact-hero__content">
            <SectionHeading
              id="contact-hero-heading"
              eyebrow={contactHeroData.eyebrow}
              headingAs="h1"
              titleSize="display"
              title={contactHeroData.title}
              description={contactHeroData.description}
            />
          </div>

          <TiltCard
            as="aside"
            stageClassName="contact-hero__status-stage"
            className="contact-hero__status"
            aria-label="Contact availability status"
            maxTiltX={9}
            maxTiltY={12}
            maxShift={6}
            data-contact-hero=""
          >
            <div className="contact-status__head tilt-card__depth-2">
              <Logo
                variant="symbol-white"
                size="sm"
                alt=""
                className="contact-status__symbol"
              />
              <span>{contactHeroData.deliveryStatusHeadline}</span>
            </div>
            <p className="contact-status__note tilt-card__depth-1">
              {contactHeroData.deliveryStatusNote}
            </p>
            <p className="contact-status__omission tilt-card__depth-1">
              Verified direct email, phone, and office details are omitted until
              official communication channels are published.
            </p>
          </TiltCard>
        </div>
      </Container>
    </section>
  );
}
