import { useLayoutEffect, useRef } from 'react';
import { ArrowRight, Monitor } from 'lucide-react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { featuresCtaData } from '../../featuresPageData';
import './FeaturesCta.css';

export function FeaturesCta() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-features-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="features-cta"
      aria-labelledby="features-cta-heading"
    >
      <Container>
        <div className="features-cta__banner surface-obsidian">
          <div className="features-cta__content">
            <SectionHeading
              id="features-cta-heading"
              eyebrow={featuresCtaData.eyebrow}
              title={featuresCtaData.title}
              description={featuresCtaData.description}
              inverse
            />

            <div className="features-cta__actions" data-features-reveal>
              <Button
                to={featuresCtaData.primaryCta.path}
                variant="light"
                size="lg"
                icon={<ArrowRight size={18} strokeWidth={1.75} />}
                iconPosition="right"
              >
                {featuresCtaData.primaryCta.label}
              </Button>
              <Button
                to={featuresCtaData.secondaryCta.path}
                variant="outline"
                size="lg"
              >
                {featuresCtaData.secondaryCta.label}
              </Button>
            </div>
          </div>

          <div className="features-cta__aside" data-features-reveal>
            <Logo variant="tagline-light" size="md" alt="" loading="lazy" />
            <p className="features-cta__availability">
              <Monitor size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{featuresCtaData.availabilityNote}</span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
