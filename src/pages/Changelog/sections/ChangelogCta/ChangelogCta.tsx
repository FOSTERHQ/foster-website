import { useLayoutEffect, useRef } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { changelogCtaData } from '../../changelogData';
import './ChangelogCta.css';

export function ChangelogCta() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-changelog-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="changelog-cta"
      aria-labelledby="changelog-cta-heading"
    >
      <Container>
        <div className="changelog-cta__banner surface-obsidian">
          <div className="changelog-cta__content">
            <SectionHeading
              id="changelog-cta-heading"
              eyebrow={changelogCtaData.eyebrow}
              title={changelogCtaData.title}
              description={changelogCtaData.description}
              inverse
            />

            <div className="changelog-cta__actions" data-changelog-reveal>
              <Button
                to={changelogCtaData.primaryCta.path}
                variant="light"
                size="lg"
                icon={<ArrowRight size={18} strokeWidth={1.75} />}
                iconPosition="right"
              >
                {changelogCtaData.primaryCta.label}
              </Button>
              <Button
                to={changelogCtaData.secondaryCta.path}
                variant="outline"
                size="lg"
              >
                {changelogCtaData.secondaryCta.label}
              </Button>
            </div>
          </div>

          <div className="changelog-cta__aside" data-changelog-reveal>
            <Logo variant="tagline-light" size="md" alt="" loading="lazy" />
            <p className="changelog-cta__note">
              <Compass size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{changelogCtaData.statusNote}</span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
