import { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { siteConfig } from '../../../../constants/siteConfig';
import { aboutVisionData } from '../../aboutPageData';
import './AboutVision.css';

export function AboutVision() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-about-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="about-vision surface-obsidian"
      aria-labelledby="about-vision-heading"
    >
      <Container className="about-section__inner">
        <div className="about-vision__grid">
          <div className="about-vision__narrative">
            <SectionHeading
              id="about-vision-heading"
              eyebrow={aboutVisionData.eyebrow}
              title={aboutVisionData.title}
              inverse
            />
            {aboutVisionData.paragraphs.map((text, idx) => (
              <TextMotion
                key={text}
                as="p"
                variant="paragraph"
                delay={0.12 + idx * 0.08}
                className="about-vision__paragraph"
              >
                {text}
              </TextMotion>
            ))}
          </div>

          <aside className="about-vision__stage-card" data-about-reveal>
            <TextMotion
              as="p"
              variant="eyebrow"
              className="about-vision__stage-eyebrow"
            >
              {aboutVisionData.stageCardEyebrow}
            </TextMotion>
            <TextMotion
              as="p"
              variant="paragraph"
              delay={0.1}
              className="about-vision__stage-text"
            >
              {aboutVisionData.stageCardText}
            </TextMotion>
            <Link to={siteConfig.routes.products} className="about-vision__link">
              <span>Review planned platform architecture</span>
              <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </Container>
    </section>
  );
}
