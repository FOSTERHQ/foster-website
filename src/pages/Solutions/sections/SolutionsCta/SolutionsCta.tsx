import { useLayoutEffect, useRef } from 'react';
import { ArrowRight, Monitor } from 'lucide-react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { solutionsCtaData } from '../../solutionsPageData';
import './SolutionsCta.css';

export function SolutionsCta() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-solutions-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="solutions-cta"
      aria-labelledby="solutions-cta-heading"
    >
      <Container>
        <div className="solutions-cta__banner surface-obsidian">
          <div className="solutions-cta__content">
            <SectionHeading
              id="solutions-cta-heading"
              eyebrow={solutionsCtaData.eyebrow}
              title={solutionsCtaData.title}
              description={solutionsCtaData.description}
              inverse
            />

            <div className="solutions-cta__actions" data-solutions-reveal>
              <Button
                to={solutionsCtaData.primaryCta.path}
                variant="light"
                size="lg"
                icon={<ArrowRight size={18} strokeWidth={1.75} />}
                iconPosition="right"
              >
                {solutionsCtaData.primaryCta.label}
              </Button>
              <Button
                to={solutionsCtaData.secondaryCta.path}
                variant="outline"
                size="lg"
              >
                {solutionsCtaData.secondaryCta.label}
              </Button>
            </div>
          </div>

          <div className="solutions-cta__aside" data-solutions-reveal>
            <Logo variant="tagline-light" size="md" alt="" loading="lazy" />
            <p className="solutions-cta__availability">
              <Monitor size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{solutionsCtaData.availabilityNote}</span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
