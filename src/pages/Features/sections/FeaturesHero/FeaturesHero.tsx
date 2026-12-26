import { useLayoutEffect, useRef } from 'react';
import { ArrowDownRight, ArrowRight, Layers } from 'lucide-react';
import { prefersReducedMotion } from '../../../../animations/animationUtils';
import { gsap } from '../../../../animations/gsapConfig';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { DotGridBackground } from '../../../../components/DotGridBackground/DotGridBackground';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { TiltCard } from '../../../../components/TiltCard/TiltCard';
import { scrollToTarget } from '../../../../utils/scrollUtils';
import {
  featuresChapterLinks,
  featuresHeroData,
  heroEcosystemLayers,
} from '../../featuresPageData';
import './FeaturesHero.css';

export function FeaturesHero() {
  const heroRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-features-hero]', {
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
      className="features-hero"
      aria-labelledby="features-hero-heading"
    >
      <DotGridBackground mask="radial" />

      <Container className="features-hero__inner">
        <div className="features-hero__grid">
          <div className="features-hero__content">
            <SectionHeading
              id="features-hero-heading"
              eyebrow={featuresHeroData.eyebrow}
              headingAs="h1"
              titleSize="display"
              title={featuresHeroData.title}
              description={featuresHeroData.description}
            />

            <div className="features-hero__actions" data-features-hero>
              <Button
                type="button"
                variant="primary"
                size="lg"
                icon={<ArrowRight size={18} strokeWidth={1.75} />}
                iconPosition="right"
                onClick={() =>
                  scrollToTarget(featuresHeroData.primaryCta.targetId)
                }
              >
                {featuresHeroData.primaryCta.label}
              </Button>
              <Button
                to={featuresHeroData.secondaryCta.path}
                variant="outline"
                size="lg"
              >
                {featuresHeroData.secondaryCta.label}
              </Button>
            </div>
          </div>

          <TiltCard
            as="aside"
            stageClassName="features-hero__stage"
            className="features-hero__blueprint"
            aria-label="Conceptual FOSTER platform architecture"
            maxTiltX={8}
            maxTiltY={10}
            maxShift={5}
            data-features-hero=""
          >
            <div className="features-blueprint__head tilt-card__depth-2">
              <div className="features-blueprint__brand">
                <Logo
                  variant="symbol-white"
                  size="sm"
                  alt=""
                  className="features-blueprint__symbol"
                />
                <span>{featuresHeroData.blueprintHeader}</span>
              </div>
              <span className="features-blueprint__badge">
                {featuresHeroData.blueprintBadge}
              </span>
            </div>

            <ol className="features-blueprint__layers tilt-card__depth-1">
              {heroEcosystemLayers.map((layer) => (
                <li key={layer.index} className="features-blueprint__layer">
                  <span className="features-blueprint__layer-index">
                    {layer.index}
                  </span>
                  <div className="features-blueprint__layer-body">
                    <p className="features-blueprint__layer-title">
                      {layer.label}
                    </p>
                    <p className="features-blueprint__layer-summary">
                      {layer.summary}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="features-blueprint__foot tilt-card__depth-1">
              <Layers size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>{featuresHeroData.blueprintNote}</span>
            </div>
          </TiltCard>
        </div>

        <nav
          className="features-hero__chapters"
          aria-label="Jump to capability section"
          data-features-hero
        >
          {featuresChapterLinks.map((chapter) => (
            <button
              key={chapter.id}
              type="button"
              className="features-chapter-btn"
              onClick={() => scrollToTarget(chapter.targetId)}
            >
              <span className="features-chapter-btn__index">
                {chapter.index}
              </span>
              <span className="features-chapter-btn__label">
                {chapter.label}
              </span>
              <ArrowDownRight
                size={14}
                strokeWidth={1.75}
                className="features-chapter-btn__icon"
                aria-hidden="true"
              />
            </button>
          ))}
        </nav>
      </Container>
    </section>
  );
}
