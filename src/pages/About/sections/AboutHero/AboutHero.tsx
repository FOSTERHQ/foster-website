import { useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { prefersReducedMotion } from '../../../../animations/animationUtils';
import { gsap } from '../../../../animations/gsapConfig';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { DotGridBackground } from '../../../../components/DotGridBackground/DotGridBackground';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { TiltCard } from '../../../../components/TiltCard/TiltCard';
import { siteConfig } from '../../../../constants/siteConfig';
import { aboutHeroData } from '../../aboutPageData';
import './AboutHero.css';

export function AboutHero() {
  const heroRef = useRef<HTMLElement>(null);

  /* Above-the-fold entrance choreography synchronized before first paint */
  useLayoutEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-about-hero]', {
        opacity: 0,
        y: 16,
        duration: 0.52,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity,willChange',
      });
    }, heroEl);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="about-hero"
      aria-labelledby="about-hero-heading"
    >
      <DotGridBackground mask="radial" />

      <Container className="about-hero__inner">
        <div className="about-hero__grid">
          <div className="about-hero__content">
            <SectionHeading
              id="about-hero-heading"
              eyebrow={aboutHeroData.eyebrow}
              headingAs="h1"
              titleSize="display"
              title={aboutHeroData.title}
              description={aboutHeroData.description}
            />

            <div className="about-hero__actions" data-about-hero>
              <Button
                to={siteConfig.routes.products}
                variant="primary"
                size="lg"
                icon={
                  <ArrowRight
                    size={18}
                    strokeWidth={1.75}
                    className="about-hero__cta-arrow"
                  />
                }
                iconPosition="right"
              >
                Explore Products
              </Button>
              <Button
                to={siteConfig.routes.contact}
                variant="outline"
                size="lg"
              >
                Contact FOSTER
              </Button>
            </div>
          </div>

          <TiltCard
            stageClassName="about-hero__card-stage"
            className="about-hero__brand-card"
            maxTiltX={12}
            maxTiltY={15}
            maxShift={8}
            data-about-hero=""
          >
            <div className="about-hero__logo-stage tilt-card__depth-2">
              <Logo variant="stacked-light" size="lg" alt="FOSTER" />
            </div>

            <p className="about-hero__brand-note tilt-card__depth-1">
              {aboutHeroData.brandCardNote}
            </p>
          </TiltCard>
        </div>
      </Container>
    </section>
  );
}
