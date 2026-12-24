import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../../../constants/siteConfig';
import { aboutVisionData } from '../../aboutPageData';
import './AboutVision.css';

export function AboutVision() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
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
          <div className="about-vision__narrative" data-about-reveal>
            <SectionHeading
              id="about-vision-heading"
              eyebrow={aboutVisionData.eyebrow}
              title={aboutVisionData.title}
              inverse
            />
            {aboutVisionData.paragraphs.map((text) => (
              <p key={text} className="about-vision__paragraph">
                {text}
              </p>
            ))}
          </div>

          <aside className="about-vision__stage-card" data-about-reveal>
            <p className="about-vision__stage-eyebrow">
              {aboutVisionData.stageCardEyebrow}
            </p>
            <p className="about-vision__stage-text">
              {aboutVisionData.stageCardText}
            </p>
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
