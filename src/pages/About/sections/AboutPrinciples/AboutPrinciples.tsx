import { useLayoutEffect, useRef } from 'react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { aboutPrinciplesList } from '../../aboutPageData';
import './AboutPrinciples.css';

export function AboutPrinciples() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-about-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="about-principles"
      aria-labelledby="about-principles-heading"
    >
      <Container className="about-section__inner">
        <div className="about-principles__grid">
          <div className="about-principles__header">
            <SectionHeading
              id="about-principles-heading"
              eyebrow="Our Principles"
              title="Values behind the design."
              description="Five clear commitments guiding how FOSTER structures product craft, teamwork, and trust."
            />
          </div>

          <ol className="about-principles__list" data-about-reveal>
            {aboutPrinciplesList.map((item) => (
              <li key={item.index} className="about-principle-row">
                <span className="about-principle-row__index">{item.index}</span>
                <div className="about-principle-row__body">
                  <TextMotion
                    as="h3"
                    variant="heading"
                    delay={0.04}
                    className="about-principle-row__title"
                  >
                    {item.title}
                  </TextMotion>
                  <TextMotion
                    as="p"
                    variant="paragraph"
                    delay={0.1}
                    className="about-principle-row__desc"
                  >
                    {item.description}
                  </TextMotion>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
