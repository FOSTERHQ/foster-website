import { useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { resourcesCtaData } from '../../resourcesPageData';
import './ResourcesCta.css';

export function ResourcesCta() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-resources-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="resources-cta"
      aria-labelledby="resources-cta-heading"
    >
      <Container>
        <div className="resources-cta__banner surface-obsidian">
          <div className="resources-cta__content">
            <SectionHeading
              id="resources-cta-heading"
              eyebrow={resourcesCtaData.eyebrow}
              title={resourcesCtaData.title}
              description={resourcesCtaData.description}
              inverse
            />

            <div className="resources-cta__actions" data-resources-reveal>
              <Button
                to={resourcesCtaData.ctaPath}
                variant="light"
                size="lg"
                icon={<ArrowRight size={18} strokeWidth={1.75} />}
                iconPosition="right"
              >
                {resourcesCtaData.ctaLabel}
              </Button>
              <Button
                to={resourcesCtaData.secondaryPath}
                variant="outline"
                size="lg"
              >
                {resourcesCtaData.secondaryLabel}
              </Button>
            </div>
          </div>

          <div className="resources-cta__aside" data-resources-reveal>
            <Logo variant="tagline-light" size="md" alt="" loading="lazy" />
            <p className="resources-cta__note">
              Looking for general platform information or wanting to share
              feedback? Our team welcomes enquiries directly through Contact.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
