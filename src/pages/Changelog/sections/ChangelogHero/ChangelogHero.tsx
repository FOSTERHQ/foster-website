import { useLayoutEffect, useRef } from 'react';
import { ArrowRight, GitCommitHorizontal } from 'lucide-react';
import { prefersReducedMotion } from '../../../../animations/animationUtils';
import { gsap } from '../../../../animations/gsapConfig';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { DotGridBackground } from '../../../../components/DotGridBackground/DotGridBackground';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { TiltCard } from '../../../../components/TiltCard/TiltCard';
import { scrollToTarget } from '../../../../utils/scrollUtils';
import { changelogHeroData } from '../../changelogData';
import type { ChangelogStatus } from '../../changelogData';
import './ChangelogHero.css';

function getHeroStatusClass(status: ChangelogStatus): string {
  if (status === 'In Development') {
    return 'changelog-status-badge changelog-status-badge--dev';
  }
  if (status === 'In Preparation') {
    return 'changelog-status-badge changelog-status-badge--prep';
  }
  if (status === 'Planned') {
    return 'changelog-status-badge changelog-status-badge--planned';
  }
  return 'changelog-status-badge changelog-status-badge--announced';
}

export function ChangelogHero() {
  const heroRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-changelog-hero]', {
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
      className="changelog-hero"
      aria-labelledby="changelog-hero-heading"
    >
      <DotGridBackground mask="radial" />

      <Container className="changelog-hero__inner">
        <div className="changelog-hero__grid">
          <div className="changelog-hero__content">
            <SectionHeading
              id="changelog-hero-heading"
              eyebrow={changelogHeroData.eyebrow}
              headingAs="h1"
              titleSize="display"
              title={changelogHeroData.title}
              description={changelogHeroData.description}
            />

            <div className="changelog-hero__actions" data-changelog-hero>
              <Button
                type="button"
                variant="primary"
                size="lg"
                icon={<ArrowRight size={18} strokeWidth={1.75} />}
                iconPosition="right"
                onClick={() => scrollToTarget('changelog-timeline-section')}
              >
                {changelogHeroData.primaryActionLabel}
              </Button>
              <Button
                to={changelogHeroData.secondaryActionPath}
                variant="outline"
                size="lg"
              >
                {changelogHeroData.secondaryActionLabel}
              </Button>
            </div>
          </div>

          <TiltCard
            as="aside"
            stageClassName="changelog-hero__stage"
            className="changelog-hero__card"
            aria-label="Current FOSTER development milestone tracks"
            maxTiltX={8}
            maxTiltY={10}
            maxShift={5}
            data-changelog-hero=""
          >
            <div className="evolution-card__head tilt-card__depth-2">
              <div className="evolution-card__brand">
                <Logo
                  variant="symbol-white"
                  size="sm"
                  alt=""
                  className="evolution-card__symbol"
                />
                <span>{changelogHeroData.cardTitle}</span>
              </div>
              <span className="evolution-card__badge">
                {changelogHeroData.cardBadge}
              </span>
            </div>

            <ul className="evolution-card__tracks tilt-card__depth-1">
              {changelogHeroData.tracks.map((track) => (
                <li key={track.label} className="evolution-card__track">
                  <div className="evolution-card__track-top">
                    <span className="evolution-card__track-label">
                      {track.label}
                    </span>
                    <span className={getHeroStatusClass(track.status)}>
                      <span className="changelog-status-badge__dot" />
                      {track.status}
                    </span>
                  </div>
                  <p className="evolution-card__track-detail">{track.detail}</p>
                </li>
              ))}
            </ul>

            <p className="evolution-card__foot tilt-card__depth-1">
              <GitCommitHorizontal
                size={14}
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{changelogHeroData.cardFootnote}</span>
            </p>
          </TiltCard>
        </div>
      </Container>
    </section>
  );
}
