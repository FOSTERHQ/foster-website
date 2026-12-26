import { useLayoutEffect, useRef } from 'react';
import { ArrowRight, Map } from 'lucide-react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { roadmapCtaData } from '../../roadmapData';
import './RoadmapCta.css';

export function RoadmapCta() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-roadmap-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="roadmap-cta"
      aria-labelledby="roadmap-cta-heading"
    >
      <Container>
        <div className="roadmap-cta__banner surface-obsidian">
          <div className="roadmap-cta__content">
            <SectionHeading
              id="roadmap-cta-heading"
              eyebrow={roadmapCtaData.eyebrow}
              title={roadmapCtaData.title}
              description={roadmapCtaData.description}
              inverse
            />

            <div className="roadmap-cta__actions" data-roadmap-reveal>
              <Button
                to={roadmapCtaData.primaryCta.path}
                variant="light"
                size="lg"
                icon={<ArrowRight size={18} strokeWidth={1.75} />}
                iconPosition="right"
              >
                {roadmapCtaData.primaryCta.label}
              </Button>
              <Button
                to={roadmapCtaData.secondaryCta.path}
                variant="outline"
                size="lg"
              >
                {roadmapCtaData.secondaryCta.label}
              </Button>
            </div>
          </div>

          <div className="roadmap-cta__aside" data-roadmap-reveal>
            <Logo variant="tagline-light" size="md" alt="" loading="lazy" />
            <p className="roadmap-cta__note">
              <Map size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{roadmapCtaData.statusNote}</span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
