import { useLayoutEffect, useRef } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { prefersReducedMotion } from '../../../../animations/animationUtils';
import { gsap } from '../../../../animations/gsapConfig';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { DotGridBackground } from '../../../../components/DotGridBackground/DotGridBackground';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { TiltCard } from '../../../../components/TiltCard/TiltCard';
import { roadmapHeroData, roadmapItems } from '../../roadmapData';
import type { RoadmapStatus } from '../../roadmapData';
import './RoadmapHero.css';

function getRoadmapStatusClass(status: RoadmapStatus): string {
  switch (status) {
    case 'In Development':
      return 'roadmap-status roadmap-status--in-dev';
    case 'In Preparation':
      return 'roadmap-status roadmap-status--in-prep';
    case 'Planned':
      return 'roadmap-status roadmap-status--planned';
    case 'Completed':
      return 'roadmap-status roadmap-status--completed';
    default:
      return 'roadmap-status roadmap-status--exploring';
  }
}

export function RoadmapHero() {
  const heroRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-roadmap-hero]', {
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

  const previewItems = roadmapItems.slice(0, 4);

  return (
    <section
      ref={heroRef}
      className="roadmap-hero"
      aria-labelledby="roadmap-hero-heading"
    >
      <DotGridBackground mask="radial" />

      <Container className="roadmap-hero__inner">
        <div className="roadmap-hero__grid">
          <div className="roadmap-hero__content">
            <SectionHeading
              id="roadmap-hero-heading"
              eyebrow={roadmapHeroData.eyebrow}
              headingAs="h1"
              titleSize="display"
              title={roadmapHeroData.title}
              description={roadmapHeroData.description}
            />

            <div className="roadmap-hero__actions" data-roadmap-hero>
              <Button
                to={roadmapHeroData.primaryCta.path}
                variant="primary"
                size="lg"
                icon={<ArrowRight size={18} strokeWidth={1.75} />}
                iconPosition="right"
              >
                {roadmapHeroData.primaryCta.label}
              </Button>
              <Button
                to={roadmapHeroData.secondaryCta.path}
                variant="outline"
                size="lg"
              >
                {roadmapHeroData.secondaryCta.label}
              </Button>
            </div>
          </div>

          <TiltCard
            as="aside"
            stageClassName="roadmap-hero__stage"
            className="roadmap-hero__card"
            aria-label="Directional FOSTER roadmap overview"
            maxTiltX={8}
            maxTiltY={10}
            maxShift={5}
            data-roadmap-hero=""
          >
            <div className="roadmap-card__head tilt-card__depth-2">
              <div className="roadmap-card__brand">
                <Logo
                  variant="symbol-white"
                  size="sm"
                  alt=""
                  className="roadmap-card__symbol"
                />
                <span>{roadmapHeroData.visualTitle}</span>
              </div>
              <span className="roadmap-card__badge">
                {roadmapHeroData.visualBadge}
              </span>
            </div>

            <ul className="roadmap-card__tracks tilt-card__depth-1">
              {previewItems.map((item) => (
                <li key={item.id} className="roadmap-card__track">
                  <span className="roadmap-card__track-name">
                    {item.category}
                  </span>
                  <span className={getRoadmapStatusClass(item.status)}>
                    <span className="roadmap-status__dot" />
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>

            <p className="roadmap-card__note tilt-card__depth-1">
              <Compass size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>{roadmapHeroData.visualNote}</span>
            </p>
          </TiltCard>
        </div>
      </Container>
    </section>
  );
}
