import { useLayoutEffect, useRef } from 'react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { aboutMissionData } from '../../aboutPageData';
import './AboutMission.css';

export function AboutMission() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-about-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="about-mission"
      aria-labelledby="about-mission-heading"
    >
      <Container className="about-section__inner">
        <div className="about-section__header">
          <SectionHeading
            id="about-mission-heading"
            eyebrow={aboutMissionData.eyebrow}
            title={aboutMissionData.title}
            description={aboutMissionData.description}
          />
        </div>

        <div className="about-mission__grid">
          {aboutMissionData.pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="about-mission-card"
              data-about-reveal
            >
              <span className="about-mission-card__index">{pillar.index}</span>
              <TextMotion
                as="h3"
                variant="heading"
                delay={0.05}
                className="about-mission-card__title"
              >
                {pillar.title}
              </TextMotion>
              <TextMotion
                as="p"
                variant="paragraph"
                delay={0.1}
                className="about-mission-card__statement"
              >
                {pillar.statement}
              </TextMotion>
              <TextMotion
                as="p"
                variant="paragraph"
                delay={0.14}
                className="about-mission-card__detail"
              >
                {pillar.detail}
              </TextMotion>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
