import { useLayoutEffect, useRef } from 'react';
import {
  Building2,
  CheckSquare,
  FolderKanban,
  MessageSquare,
  Monitor,
  Video,
} from 'lucide-react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { productVisionData } from '../../roadmapData';
import './ProductVision.css';

const VISION_ICONS = [
  MessageSquare,
  FolderKanban,
  Building2,
  Video,
  CheckSquare,
  Monitor,
] as const;

export function ProductVision() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-roadmap-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="product-vision"
      className="product-vision surface-subtle"
      aria-labelledby="product-vision-heading"
    >
      <Container className="roadmap-section__inner">
        <div className="roadmap-section__header">
          <SectionHeading
            id="product-vision-heading"
            eyebrow={productVisionData.eyebrow}
            title={productVisionData.title}
            description={productVisionData.description}
          />
        </div>

        <ol className="product-vision__grid" data-roadmap-reveal>
          {productVisionData.pillars.map((pillar, idx) => {
            const Icon = VISION_ICONS[idx % VISION_ICONS.length];
            return (
              <li key={pillar.id} className="vision-pillar">
                <div className="vision-pillar__top">
                  <span className="vision-pillar__icon" aria-hidden="true">
                    <Icon size={17} strokeWidth={1.75} />
                  </span>
                  <span className="vision-pillar__index">{pillar.index}</span>
                </div>

                <h3 className="vision-pillar__title">{pillar.title}</h3>
                <p className="vision-pillar__summary">{pillar.summary}</p>
                <p className="vision-pillar__role">{pillar.roleInEcosystem}</p>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
