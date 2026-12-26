import { useLayoutEffect, useRef } from 'react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { roadmapPrinciplesData } from '../../roadmapData';
import './DevelopmentPrinciples.css';

export function DevelopmentPrinciples() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-roadmap-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="development-principles"
      className="dev-principles surface-subtle"
      aria-labelledby="dev-principles-heading"
    >
      <Container className="roadmap-section__inner">
        <div className="dev-principles__grid">
          <div className="dev-principles__aside">
            <SectionHeading
              id="dev-principles-heading"
              eyebrow={roadmapPrinciplesData.eyebrow}
              title={roadmapPrinciplesData.title}
              description={roadmapPrinciplesData.description}
            />
          </div>

          <ol className="dev-principles__list" data-roadmap-reveal>
            {roadmapPrinciplesData.principles.map((item) => (
              <li key={item.id} className="principle-row">
                <span className="principle-row__index">{item.index}</span>
                <div className="principle-row__content">
                  <h3 className="principle-row__title">{item.title}</h3>
                  <p className="principle-row__summary">{item.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
