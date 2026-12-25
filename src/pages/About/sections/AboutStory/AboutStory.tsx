import { useLayoutEffect, useRef } from 'react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { aboutStoryData } from '../../aboutPageData';
import './AboutStory.css';

export function AboutStory() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-about-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="about-story surface-subtle"
      aria-labelledby="about-story-heading"
    >
      <Container className="about-section__inner">
        <div className="about-story__grid">
          <div className="about-story__header">
            <SectionHeading
              id="about-story-heading"
              eyebrow={aboutStoryData.eyebrow}
              title={aboutStoryData.title}
            />
          </div>

          <div className="about-story__narrative">
            <TextMotion as="p" variant="paragraph" className="about-story__lead">
              {aboutStoryData.leadParagraph}
            </TextMotion>
            <TextMotion
              as="p"
              variant="paragraph"
              delay={0.12}
              className="about-story__body"
            >
              {aboutStoryData.supportingParagraph}
            </TextMotion>

            <div className="about-story__contrasts" data-about-reveal>
              {aboutStoryData.contrasts.map((item) => (
                <div key={item.label} className="about-contrast-card">
                  <span className="about-contrast-card__label">
                    {item.label}
                  </span>
                  <p className="about-contrast-card__text">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
