import { useEffect, useRef } from 'react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { aboutMissionData } from '../../aboutPageData';
import './AboutMission.css';

export function AboutMission() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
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
        <div className="about-section__header" data-about-reveal>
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
              <h3 className="about-mission-card__title">{pillar.title}</h3>
              <p className="about-mission-card__statement">{pillar.statement}</p>
              <p className="about-mission-card__detail">{pillar.detail}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
