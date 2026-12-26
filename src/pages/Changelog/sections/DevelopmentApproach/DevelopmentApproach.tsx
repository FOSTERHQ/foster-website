import { useLayoutEffect, useRef } from 'react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { developmentApproachData } from '../../changelogData';
import './DevelopmentApproach.css';

export function DevelopmentApproach() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-changelog-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="development-approach"
      className="dev-approach surface-obsidian"
      aria-labelledby="dev-approach-heading"
    >
      <Container className="changelog-section__inner">
        <div className="changelog-section__header">
          <SectionHeading
            id="dev-approach-heading"
            eyebrow={developmentApproachData.eyebrow}
            title={developmentApproachData.title}
            description={developmentApproachData.description}
            inverse
          />
        </div>

        <ol className="dev-approach__grid" data-changelog-reveal>
          {developmentApproachData.pillars.map((pillar) => (
            <li key={pillar.id} className="approach-card">
              <span className="approach-card__index">{pillar.index}</span>
              <h3 className="approach-card__title">{pillar.title}</h3>
              <p className="approach-card__desc">{pillar.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
