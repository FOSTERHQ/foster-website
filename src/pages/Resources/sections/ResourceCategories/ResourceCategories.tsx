import { useLayoutEffect, useRef } from 'react';
import {
  ArrowDownRight,
  BookOpen,
  Compass,
  Filter,
  HelpCircle,
  Layers,
  LifeBuoy,
} from 'lucide-react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { scrollToTarget } from '../../../../utils/scrollUtils';
import { resourceCategoriesData } from '../../resourcesPageData';
import type {
  ResourceCategoryKey,
  ResourceFilterCategory,
} from '../../resourcesPageData';
import './ResourceCategories.css';

export interface ResourceCategoriesProps {
  activeCategory: ResourceFilterCategory;
  onSelectCategory: (nextCategory: ResourceFilterCategory) => void;
}

const CATEGORY_ICONS: Record<ResourceCategoryKey, typeof Compass> = {
  'getting-started': Compass,
  'product-guides': BookOpen,
  'help-center': LifeBuoy,
  faqs: HelpCircle,
  'platform-info': Layers,
};

export function ResourceCategories({
  activeCategory,
  onSelectCategory,
}: ResourceCategoriesProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-resources-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="resource-categories"
      className="resource-categories surface-subtle"
      aria-labelledby="resource-categories-heading"
    >
      <Container className="resources-section__inner">
        <div className="resources-section__header">
          <SectionHeading
            id="resource-categories-heading"
            eyebrow="Resource Directory"
            title="Five structured resource areas."
            description="Filter the directory in place or jump directly into getting started material, planned product guides, help resources, and common questions."
          />
        </div>

        <div className="resource-categories__bento">
          {resourceCategoriesData.map((category) => {
            const Icon = CATEGORY_ICONS[category.id];
            const isSelected = activeCategory === category.id;

            return (
              <article
                key={category.id}
                className={`resource-cat-card resource-cat-card--${category.id} ${
                  isSelected ? 'is-selected' : ''
                }`}
                data-resources-reveal
              >
                <div className="resource-cat-card__top">
                  <span className="resource-cat-card__icon" aria-hidden="true">
                    <Icon size={17} strokeWidth={1.75} />
                  </span>
                  <span className="resource-cat-card__count">
                    {category.itemCountLabel}
                  </span>
                </div>

                <div>
                  <p className="resource-cat-card__index">{category.index}</p>
                  <h3 className="resource-cat-card__title">
                    {category.title}
                  </h3>
                  <p className="resource-cat-card__desc">
                    {category.description}
                  </p>
                </div>

                <div className="resource-cat-card__actions">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    className={`resource-cat-card__filter-btn ${
                      isSelected ? 'is-active' : ''
                    }`}
                    onClick={() =>
                      onSelectCategory(isSelected ? 'all' : category.id)
                    }
                  >
                    <Filter size={13} strokeWidth={1.75} aria-hidden="true" />
                    <span>{isSelected ? 'Filtered' : 'Filter topic'}</span>
                  </button>

                  <button
                    type="button"
                    className="resource-cat-card__jump-btn"
                    onClick={() => scrollToTarget(category.sectionId)}
                  >
                    <span>Jump to section</span>
                    <ArrowDownRight
                      size={14}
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
