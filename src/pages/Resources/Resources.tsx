import { useMemo, useState } from 'react';
import { scrollToTarget } from '../../utils/scrollUtils';
import {
  filterResources,
  getSearchableResources,
  resourcesFaqs,
} from './resourcesPageData';
import type { ResourceFilterCategory } from './resourcesPageData';
import { GettingStarted } from './sections/GettingStarted/GettingStarted';
import { HelpCenter } from './sections/HelpCenter/HelpCenter';
import { PlatformInformation } from './sections/PlatformInformation/PlatformInformation';
import { ProductGuides } from './sections/ProductGuides/ProductGuides';
import { ResourceCategories } from './sections/ResourceCategories/ResourceCategories';
import { ResourcesCta } from './sections/ResourcesCta/ResourcesCta';
import { ResourcesFaq } from './sections/ResourcesFaq/ResourcesFaq';
import { ResourcesHero } from './sections/ResourcesHero/ResourcesHero';
import './Resources.css';

export function Resources() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] =
    useState<ResourceFilterCategory>('all');
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    resourcesFaqs[0].id,
  );

  const allResources = useMemo(() => getSearchableResources(), []);

  const filteredResults = useMemo(
    () => filterResources(allResources, searchQuery, activeCategory),
    [allResources, searchQuery, activeCategory],
  );

  const handleClearFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
  };

  const handleCategoryFromSection = (nextCategory: ResourceFilterCategory) => {
    setActiveCategory(nextCategory);
    if (nextCategory !== 'all') {
      window.requestAnimationFrame(() => {
        scrollToTarget('resources-search-results');
      });
    }
  };

  const handleOpenFaqFromSearch = (faqId: string) => {
    setOpenFaqId(faqId);
    scrollToTarget(faqId, {
      onComplete: () => {
        document.getElementById(`resources-faq-btn-${faqId}`)?.focus({
          preventScroll: true,
        });
      },
    });
  };

  const handleToggleFaq = (faqId: string) => {
    setOpenFaqId((prev) => (prev === faqId ? null : faqId));
  };

  return (
    <div className="resources-page">
      <ResourcesHero
        searchQuery={searchQuery}
        activeCategory={activeCategory}
        results={filteredResults}
        totalCount={allResources.length}
        onSearchChange={setSearchQuery}
        onCategoryChange={setActiveCategory}
        onClearFilters={handleClearFilters}
        onOpenFaq={handleOpenFaqFromSearch}
      />
      <ResourceCategories
        activeCategory={activeCategory}
        onSelectCategory={handleCategoryFromSection}
      />
      <GettingStarted />
      <ProductGuides />
      <HelpCenter />
      <ResourcesFaq openFaqId={openFaqId} onToggleFaq={handleToggleFaq} />
      <PlatformInformation />
      <ResourcesCta />
    </div>
  );
}
