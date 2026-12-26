import { useMemo, useState } from 'react';
import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import {
  changelogEntries,
  filterChangelogEntries,
} from './changelogData';
import type { ChangelogCategory, ChangelogStatus } from './changelogData';
import { ChangelogCta } from './sections/ChangelogCta/ChangelogCta';
import { ChangelogFilters } from './sections/ChangelogFilters/ChangelogFilters';
import { ChangelogHero } from './sections/ChangelogHero/ChangelogHero';
import { ChangelogTimeline } from './sections/ChangelogTimeline/ChangelogTimeline';
import { DevelopmentApproach } from './sections/DevelopmentApproach/DevelopmentApproach';
import { DevelopmentStatus } from './sections/DevelopmentStatus/DevelopmentStatus';
import './Changelog.css';

export function Changelog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | ChangelogCategory
  >('All');
  const [selectedStatus, setSelectedStatus] = useState<
    'All' | ChangelogStatus
  >('All');

  const visibleEntries = useMemo(
    () =>
      filterChangelogEntries(
        changelogEntries,
        searchQuery,
        selectedCategory,
        selectedStatus,
      ),
    [searchQuery, selectedCategory, selectedStatus],
  );

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedStatus('All');
  };

  return (
    <div className="changelog-page">
      <ChangelogHero />
      <DevelopmentStatus
        activeStatus={selectedStatus}
        onSelectStatus={setSelectedStatus}
      />

      <section
        id="changelog-timeline-section"
        className="changelog-timeline-section"
        aria-labelledby="changelog-timeline-heading"
      >
        <Container className="changelog-section__inner">
          <div className="changelog-section__header">
            <SectionHeading
              id="changelog-timeline-heading"
              eyebrow="Update Log"
              title="Milestones & platform progress."
              description="Filter entries by capability area or development stage to review ongoing work across FOSTER."
            />
          </div>

          <ChangelogFilters
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            selectedStatus={selectedStatus}
            visibleCount={visibleEntries.length}
            totalCount={changelogEntries.length}
            onSearchChange={setSearchQuery}
            onCategoryChange={setSelectedCategory}
            onStatusChange={setSelectedStatus}
            onClearFilters={handleClearFilters}
          />

          <ChangelogTimeline
            entries={visibleEntries}
            searchQuery={searchQuery}
            onClearFilters={handleClearFilters}
          />
        </Container>
      </section>

      <DevelopmentApproach />
      <ChangelogCta />
    </div>
  );
}
