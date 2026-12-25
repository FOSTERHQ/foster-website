import { useLayoutEffect, useRef } from 'react';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { initDownloadSectionEffects } from '../../downloadEffects';
import { intendedOnboardingSteps } from '../../downloadPageData';
import './DownloadOnboarding.css';

export function DownloadOnboarding() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return initDownloadSectionEffects(root);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="download-onboarding"
      aria-labelledby="download-onboarding-heading"
    >
      <Container className="download-section__inner">
        <div className="download-preview__top">
          <SectionHeading
            id="download-onboarding-heading"
            eyebrow="Getting Started"
            title="Intended desktop onboarding flow."
            description="Once public installers are released, setting up FOSTER Desktop is designed to follow five straightforward steps."
          />
          <span
            className="download-conceptual-pill"
            data-download-reveal="header"
          >
            Intended flow · Pending public release
          </span>
        </div>

        <ol className="download-onboarding__steps" data-download-group>
          {intendedOnboardingSteps.map((step) => (
            <li
              key={step.step}
              className="download-step-card"
              data-download-reveal="item"
              data-cursor-surface
            >
              <span className="download-step-card__num">{step.step}</span>
              <TextMotion
                as="h3"
                variant="heading"
                delay={0.04}
                className="download-step-card__title"
              >
                {step.title}
              </TextMotion>
              <TextMotion
                as="p"
                variant="paragraph"
                delay={0.1}
                className="download-step-card__detail"
              >
                {step.detail}
              </TextMotion>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
