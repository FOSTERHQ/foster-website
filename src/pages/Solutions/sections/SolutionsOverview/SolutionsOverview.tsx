import { useLayoutEffect, useRef } from 'react';
import {
  ArrowDownRight,
  Briefcase,
  Building2,
  Rocket,
  User,
  Users,
} from 'lucide-react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { scrollToTarget } from '../../../../utils/scrollUtils';
import { solutionsOverviewData } from '../../solutionsPageData';
import type { AudienceScaleId } from '../../solutionsPageData';
import './SolutionsOverview.css';

const AUDIENCE_ICONS: Record<AudienceScaleId, typeof User> = {
  individuals: User,
  startups: Rocket,
  'small-teams': Users,
  'growing-businesses': Briefcase,
  enterprises: Building2,
};

export function SolutionsOverview() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-solutions-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="solutions-overview"
      className="solutions-overview surface-subtle"
      aria-labelledby="solutions-overview-heading"
    >
      <Container className="solutions-section__inner">
        <div className="solutions-section__header">
          <SectionHeading
            id="solutions-overview-heading"
            eyebrow={solutionsOverviewData.eyebrow}
            title={solutionsOverviewData.title}
            description={solutionsOverviewData.description}
          />
        </div>

        <div className="solutions-overview__bento">
          {solutionsOverviewData.categories.map((item) => {
            const Icon = AUDIENCE_ICONS[item.id];
            const isObsidian = item.visualTone === 'obsidian';

            return (
              <article
                key={item.id}
                className={`overview-card overview-card--${item.id} overview-card--tone-${item.visualTone} ${
                  isObsidian ? 'surface-obsidian' : ''
                }`}
                data-solutions-reveal
              >
                <div className="overview-card__head">
                  <span className="overview-card__index">{item.index}</span>
                  <span className="overview-card__icon" aria-hidden="true">
                    <Icon size={17} strokeWidth={1.75} />
                  </span>
                </div>

                <div className="overview-card__body">
                  <p className="overview-card__tagline">{item.tagline}</p>
                  <h3 className="overview-card__title">{item.title}</h3>
                  <p className="overview-card__description">
                    {item.description}
                  </p>
                </div>

                <div className="overview-card__footer">
                  <p className="overview-card__use-case">{item.useCase}</p>
                  <button
                    type="button"
                    className="overview-card__jump"
                    onClick={() => scrollToTarget(item.sectionId)}
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowDownRight
                      size={15}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
