import { useLayoutEffect, useRef } from 'react';
import {
  ArrowRight,
  CheckSquare,
  FolderKanban,
  MessageSquare,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { productsCapabilities } from '../../productsPageData';
import type { ProductsCapabilityId } from '../../productsPageData';
import './ProductsCapabilities.css';

const CAPABILITY_ICONS: Record<ProductsCapabilityId, typeof MessageSquare> = {
  communication: MessageSquare,
  collaboration: FolderKanban,
  meetings: Video,
  productivity: CheckSquare,
  security: ShieldCheck,
};

export function ProductsCapabilities() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-products-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="products-capabilities"
      className="products-capabilities surface-subtle"
      aria-labelledby="products-capabilities-heading"
    >
      <Container className="products-section__inner">
        <div className="products-section__header">
          <SectionHeading
            id="products-capabilities-heading"
            eyebrow="Core Capabilities"
            title="Five pillars designed as one system."
            description="Each module serves a clear everyday purpose while preserving shared context across the wider workspace."
          />
        </div>

        <div className="products-capabilities__grid">
          {productsCapabilities.map((cap) => {
            const Icon = CAPABILITY_ICONS[cap.id];
            const isDarkSurface =
              cap.surfaceTone === 'dark' || cap.surfaceTone === 'obsidian';

            return (
              <article
                key={cap.id}
                id={`capability-${cap.id}`}
                className={`cap-card cap-card--${cap.id} cap-card--tone-${cap.surfaceTone} ${
                  isDarkSurface ? 'surface-obsidian' : ''
                }`}
                data-products-reveal
              >
                <div className="cap-card__main">
                  <div className="cap-card__top">
                    <span className="cap-card__index">{cap.index}</span>
                    <span className="cap-card__icon" aria-hidden="true">
                      <Icon size={17} strokeWidth={1.75} />
                    </span>
                  </div>

                  <TextMotion
                    as="h3"
                    variant="heading"
                    delay={0.04}
                    className="cap-card__title"
                  >
                    {cap.name}
                  </TextMotion>
                  <TextMotion
                    as="p"
                    variant="paragraph"
                    delay={0.1}
                    className="cap-card__summary"
                  >
                    {cap.summary}
                  </TextMotion>
                  <TextMotion
                    as="p"
                    variant="paragraph"
                    delay={0.14}
                    className="cap-card__role"
                  >
                    {cap.ecosystemRole}
                  </TextMotion>

                  <ul className="cap-card__highlights">
                    {cap.keyElements.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <Link to={cap.homeHash} className="cap-card__link">
                    <span>{cap.homeLinkLabel}</span>
                    <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>

                <div
                  className="cap-preview"
                  aria-label={`${cap.name} conceptual preview`}
                >
                  <p className="cap-preview__label">{cap.previewLabel}</p>
                  <ul className="cap-preview__rows">
                    {cap.previewRows.map((row) => (
                      <li key={row.label} className="cap-preview__row">
                        <span className="cap-preview__row-name">
                          {row.label}
                        </span>
                        <span className="cap-preview__row-tag">{row.tag}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
