import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Layers } from 'lucide-react';
import { prefersReducedMotion } from '../../../../animations/animationUtils';
import { gsap } from '../../../../animations/gsapConfig';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { DotGridBackground } from '../../../../components/DotGridBackground/DotGridBackground';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { TiltCard } from '../../../../components/TiltCard/TiltCard';
import {
  heroScaleProfiles,
  solutionsHeroData,
} from '../../solutionsPageData';
import type { AudienceScaleId } from '../../solutionsPageData';
import './SolutionsHero.css';

export function SolutionsHero() {
  const heroRef = useRef<HTMLElement>(null);
  const [activeScaleId, setActiveScaleId] =
    useState<AudienceScaleId>('startups');

  const activeProfile =
    heroScaleProfiles.find((item) => item.id === activeScaleId) ??
    heroScaleProfiles[0];

  useLayoutEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-solutions-hero]', {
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
      className="solutions-hero"
      aria-labelledby="solutions-hero-heading"
    >
      <DotGridBackground mask="radial" />

      <Container className="solutions-hero__inner">
        <div className="solutions-hero__grid">
          <div className="solutions-hero__content">
            <SectionHeading
              id="solutions-hero-heading"
              eyebrow={solutionsHeroData.eyebrow}
              headingAs="h1"
              titleSize="display"
              title={solutionsHeroData.title}
              description={solutionsHeroData.description}
            />

            <div className="solutions-hero__actions" data-solutions-hero>
              <Button
                to={solutionsHeroData.primaryCta.path}
                variant="primary"
                size="lg"
                icon={<ArrowRight size={18} strokeWidth={1.75} />}
                iconPosition="right"
              >
                {solutionsHeroData.primaryCta.label}
              </Button>
              <Button
                to={solutionsHeroData.secondaryCta.path}
                variant="outline"
                size="lg"
              >
                {solutionsHeroData.secondaryCta.label}
              </Button>
            </div>
          </div>

          <TiltCard
            as="aside"
            stageClassName="solutions-hero__stage"
            className="solutions-hero__visual"
            aria-label="Conceptual FOSTER workspace views across team scales"
            maxTiltX={8}
            maxTiltY={10}
            maxShift={5}
            data-solutions-hero=""
          >
            <div className="solutions-visual__head tilt-card__depth-2">
              <div className="solutions-visual__brand">
                <Logo
                  variant="symbol-white"
                  size="sm"
                  alt=""
                  className="solutions-visual__symbol"
                />
                <span>FOSTER Adaptable Workspace</span>
              </div>
              <span className="solutions-badge">
                <span className="solutions-badge__dot" />
                Conceptual Preview
              </span>
            </div>

            <div
              className="solutions-visual__selector tilt-card__depth-1"
              role="group"
              aria-label="Preview FOSTER across different team scales"
            >
              {heroScaleProfiles.map((profile) => {
                const isActive = profile.id === activeScaleId;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    aria-pressed={isActive}
                    className={`solutions-visual__pill ${
                      isActive ? 'is-active' : ''
                    }`}
                    onClick={() => setActiveScaleId(profile.id)}
                  >
                    {profile.label}
                  </button>
                );
              })}
            </div>

            <div className="solutions-visual__preview tilt-card__depth-1">
              <p className="solutions-visual__workspace-title">
                {activeProfile.workspaceExample}
              </p>
              <p className="solutions-visual__workspace-context">
                {activeProfile.activeContext}
              </p>

              <ul className="solutions-visual__modules">
                {activeProfile.primaryModules.map((mod) => (
                  <li key={mod} className="solutions-visual__module">
                    <Check size={13} strokeWidth={2} aria-hidden="true" />
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>

              <p className="solutions-visual__outcome">
                <Layers size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>{activeProfile.outcomeLine}</span>
              </p>
            </div>
          </TiltCard>
        </div>
      </Container>
    </section>
  );
}
