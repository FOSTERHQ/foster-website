import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { productGuidesData } from '../../resourcesPageData';
import type { ProductGuideItem } from '../../resourcesPageData';
import './ProductGuides.css';

type GuideStatusFilter = 'All' | ProductGuideItem['status'];

const STATUS_FILTERS: readonly GuideStatusFilter[] = [
  'All',
  'Overview',
  'In preparation',
  'Coming soon',
];

function getGuideStatusClass(status: ProductGuideItem['status']): string {
  if (status === 'Overview') {
    return 'resource-status resource-status--overview';
  }
  if (status === 'In preparation') {
    return 'resource-status resource-status--prep';
  }
  return 'resource-status resource-status--soon';
}

export function ProductGuides() {
  const sectionRef = useRef<HTMLElement>(null);
  const [statusFilter, setStatusFilter] = useState<GuideStatusFilter>('All');

  const visibleGuides = productGuidesData.entries.filter(
    (entry) => statusFilter === 'All' || entry.status === statusFilter,
  );

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-resources-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="product-guides"
      className="product-guides surface-obsidian"
      aria-labelledby="product-guides-heading"
    >
      <Container className="resources-section__inner">
        <div className="product-guides__top">
          <div className="resources-section__header">
            <SectionHeading
              id="product-guides-heading"
              eyebrow={productGuidesData.eyebrow}
              title={productGuidesData.title}
              description={productGuidesData.description}
              inverse
            />
          </div>

          <div
            className="product-guides__filters"
            role="group"
            aria-label="Filter product guides by availability status"
            data-resources-reveal
          >
            {STATUS_FILTERS.map((filter) => {
              const isSelected = statusFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isSelected}
                  className={`product-guides__filter ${
                    isSelected ? 'is-selected' : ''
                  }`}
                  onClick={() => setStatusFilter(filter)}
                >
                  {filter === 'All' ? 'All topics' : filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="product-guides__grid" data-resources-reveal>
          {visibleGuides.map((guide) => (
            <article key={guide.id} className="guide-card">
              <div className="guide-card__top">
                <span className="guide-card__topic">
                  <BookOpen size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>{guide.topicArea}</span>
                </span>
                <span className={getGuideStatusClass(guide.status)}>
                  {guide.status}
                </span>
              </div>

              <h3 className="guide-card__title">{guide.title}</h3>
              <p className="guide-card__desc">{guide.description}</p>

              <Link to={guide.path} className="guide-card__link">
                <span>{guide.linkLabel}</span>
                <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
