import { useLayoutEffect, useRef } from 'react';
import {
  ArrowDown,
  ArrowRight,
  RotateCcw,
  Search,
  SearchX,
  Sparkles,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { prefersReducedMotion } from '../../../../animations/animationUtils';
import { gsap } from '../../../../animations/gsapConfig';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { DotGridBackground } from '../../../../components/DotGridBackground/DotGridBackground';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { TiltCard } from '../../../../components/TiltCard/TiltCard';
import { resourcesHeroData } from '../../resourcesPageData';
import type {
  ResourceFilterCategory,
  ResourceStatusLabel,
  UnifiedResourceSearchItem,
} from '../../resourcesPageData';
import './ResourcesHero.css';

export interface ResourcesHeroProps {
  searchQuery: string;
  activeCategory: ResourceFilterCategory;
  results: readonly UnifiedResourceSearchItem[];
  totalCount: number;
  onSearchChange: (nextQuery: string) => void;
  onCategoryChange: (nextCategory: ResourceFilterCategory) => void;
  onClearFilters: () => void;
  onOpenFaq: (faqId: string) => void;
}

const FILTER_TABS: ReadonlyArray<{
  id: ResourceFilterCategory;
  label: string;
}> = [
  { id: 'all', label: 'All Resources' },
  { id: 'getting-started', label: 'Getting Started' },
  { id: 'product-guides', label: 'Product Guides' },
  { id: 'help-center', label: 'Help Center' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'platform-info', label: 'Platform Info' },
];

function getStatusClass(status: ResourceStatusLabel): string {
  if (status === 'Overview' || status === 'FAQ') {
    return 'resource-status resource-status--overview';
  }
  if (status === 'In preparation') {
    return 'resource-status resource-status--prep';
  }
  return 'resource-status resource-status--soon';
}

export function ResourcesHero({
  searchQuery,
  activeCategory,
  results,
  totalCount,
  onSearchChange,
  onCategoryChange,
  onClearFilters,
  onOpenFaq,
}: ResourcesHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const isFiltering =
    searchQuery.trim().length > 0 || activeCategory !== 'all';

  useLayoutEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-resources-hero]', {
        opacity: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity,willChange',
      });
    }, heroEl);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="resources-hero"
      aria-labelledby="resources-hero-heading"
    >
      <DotGridBackground mask="radial" />

      <Container className="resources-hero__inner">
        <div className="resources-hero__grid">
          <div className="resources-hero__content">
            <SectionHeading
              id="resources-hero-heading"
              eyebrow={resourcesHeroData.eyebrow}
              headingAs="h1"
              titleSize="display"
              title={resourcesHeroData.title}
              description={resourcesHeroData.description}
            />

            <div className="resources-search" data-resources-hero>
              <label htmlFor="resources-search-input" className="sr-only">
                {resourcesHeroData.searchLabel}
              </label>

              <div className="resources-search__box">
                <Search
                  size={18}
                  strokeWidth={1.75}
                  className="resources-search__icon"
                  aria-hidden="true"
                />
                <input
                  ref={inputRef}
                  id="resources-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={resourcesHeroData.searchPlaceholder}
                  className="resources-search__input"
                  aria-controls="resources-search-results"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    aria-label="Clear search query"
                    className="resources-search__clear"
                    onClick={() => {
                      onSearchChange('');
                      inputRef.current?.focus();
                    }}
                  >
                    <X size={15} strokeWidth={1.75} aria-hidden="true" />
                  </button>
                ) : null}
              </div>

              <div className="resources-search__suggestions">
                <span className="resources-search__suggest-label">Try:</span>
                {resourcesHeroData.suggestedTerms.map((term) => (
                  <button
                    key={term}
                    type="button"
                    className="resources-search__chip"
                    onClick={() => onSearchChange(term)}
                  >
                    {term}
                  </button>
                ))}
              </div>

              <div
                className="resources-search__filters"
                role="group"
                aria-label="Filter resources by category"
              >
                {FILTER_TABS.map((tab) => {
                  const isActive = tab.id === activeCategory;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={isActive}
                      className={`resources-filter-pill ${
                        isActive ? 'is-active' : ''
                      }`}
                      onClick={() => onCategoryChange(tab.id)}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <p className="resources-search__status" aria-live="polite">
                {isFiltering
                  ? `Showing ${results.length} of ${totalCount} resources`
                  : `${totalCount} resources indexed across 5 categories`}
              </p>
            </div>
          </div>

          <TiltCard
            as="aside"
            stageClassName="resources-hero__stage"
            className="resources-hero__featured"
            aria-label="Featured FOSTER resource"
            maxTiltX={8}
            maxTiltY={10}
            maxShift={5}
            data-resources-hero=""
          >
            <div className="featured-card__head tilt-card__depth-2">
              <div className="featured-card__brand">
                <Logo
                  variant="symbol-white"
                  size="sm"
                  alt=""
                  className="featured-card__symbol"
                />
                <span>{resourcesHeroData.featuredResource.badge}</span>
              </div>
              <span className="featured-card__tag">
                <Sparkles size={12} strokeWidth={1.75} aria-hidden="true" />
                <span>{resourcesHeroData.featuredResource.status}</span>
              </span>
            </div>

            <div className="featured-card__body tilt-card__depth-1">
              <h2 className="featured-card__title">
                {resourcesHeroData.featuredResource.title}
              </h2>
              <p className="featured-card__desc">
                {resourcesHeroData.featuredResource.description}
              </p>
            </div>

            <div className="featured-card__actions tilt-card__depth-1">
              <Button
                to={resourcesHeroData.featuredResource.path}
                variant="light"
                size="md"
                icon={<ArrowRight size={16} strokeWidth={1.75} />}
                iconPosition="right"
              >
                {resourcesHeroData.featuredResource.ctaLabel}
              </Button>
              <p className="featured-card__note">
                {resourcesHeroData.featuredResource.metaNote}
              </p>
            </div>
          </TiltCard>
        </div>

        {isFiltering ? (
          <div
            id="resources-search-results"
            className="resources-results"
            role="region"
            aria-label="Filtered resource directory"
          >
            <div className="resources-results__head">
              <div>
                <p className="resources-results__eyebrow">
                  Active Resource Discovery
                </p>
                <h2 className="resources-results__title">
                  {results.length === 1
                    ? '1 matching resource'
                    : `${results.length} matching resources`}
                </h2>
              </div>

              <button
                type="button"
                className="resources-results__clear-btn"
                onClick={onClearFilters}
              >
                <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>Clear filters</span>
              </button>
            </div>

            {results.length === 0 ? (
              <div className="resources-results__empty" role="status">
                <SearchX size={28} strokeWidth={1.5} aria-hidden="true" />
                <h3 className="resources-results__empty-title">
                  No matching resources found
                </h3>
                <p className="resources-results__empty-desc">
                  No entries matched{' '}
                  {searchQuery.trim() ? `"${searchQuery.trim()}"` : 'this filter'}.
                  Try a broader term or reset category filters to browse all
                  available topics.
                </p>
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={onClearFilters}
                >
                  Clear filters
                </Button>
              </div>
            ) : (
              <ul className="resources-results__list">
                {results.map((item) => (
                  <li key={item.id} className="resources-result-card">
                    <div className="resources-result-card__meta">
                      <span className="resources-result-card__cat">
                        {item.categoryLabel}
                      </span>
                      <span className={getStatusClass(item.status)}>
                        {item.status}
                      </span>
                    </div>

                    <h3 className="resources-result-card__title">
                      {item.title}
                    </h3>
                    <p className="resources-result-card__desc">
                      {item.description}
                    </p>

                    <div className="resources-result-card__foot">
                      {item.faqId ? (
                        <button
                          type="button"
                          className="resources-result-card__action"
                          onClick={() => onOpenFaq(item.faqId!)}
                        >
                          <span>{item.actionLabel}</span>
                          <ArrowDown
                            size={14}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </button>
                      ) : item.path ? (
                        <Link
                          to={item.path}
                          className="resources-result-card__action"
                        >
                          <span>{item.actionLabel}</span>
                          <ArrowRight
                            size={14}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </Link>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
