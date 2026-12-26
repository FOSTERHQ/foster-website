import { useRef } from 'react';
import { RotateCcw, Search, X } from 'lucide-react';
import {
  CHANGELOG_CATEGORIES,
  CHANGELOG_STATUSES,
} from '../../changelogData';
import type { ChangelogCategory, ChangelogStatus } from '../../changelogData';
import './ChangelogFilters.css';

export interface ChangelogFiltersProps {
  searchQuery: string;
  selectedCategory: 'All' | ChangelogCategory;
  selectedStatus: 'All' | ChangelogStatus;
  visibleCount: number;
  totalCount: number;
  onSearchChange: (nextQuery: string) => void;
  onCategoryChange: (nextCategory: 'All' | ChangelogCategory) => void;
  onStatusChange: (nextStatus: 'All' | ChangelogStatus) => void;
  onClearFilters: () => void;
}

export function ChangelogFilters({
  searchQuery,
  selectedCategory,
  selectedStatus,
  visibleCount,
  totalCount,
  onSearchChange,
  onCategoryChange,
  onStatusChange,
  onClearFilters,
}: ChangelogFiltersProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const hasActiveFilter =
    searchQuery.trim().length > 0 ||
    selectedCategory !== 'All' ||
    selectedStatus !== 'All';

  return (
    <div
      className="changelog-filters"
      role="search"
      aria-label="Filter development changelog entries"
    >
      <div className="changelog-filters__search-row">
        <div className="changelog-search__box">
          <label htmlFor="changelog-search-input" className="sr-only">
            Search changelog updates
          </label>
          <Search
            size={18}
            strokeWidth={1.75}
            className="changelog-search__icon"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            id="changelog-search-input"
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search updates by title, capability, or description..."
            className="changelog-search__input"
            aria-controls="changelog-timeline-list"
          />
          {searchQuery ? (
            <button
              type="button"
              aria-label="Clear search query"
              className="changelog-search__clear"
              onClick={() => {
                onSearchChange('');
                inputRef.current?.focus();
              }}
            >
              <X size={15} strokeWidth={1.75} aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div className="changelog-filters__meta">
          <span className="changelog-filters__count" aria-live="polite">
            Showing {visibleCount} of {totalCount} milestones
          </span>
          {hasActiveFilter ? (
            <button
              type="button"
              className="changelog-filters__reset"
              onClick={onClearFilters}
            >
              <RotateCcw size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Clear filters</span>
            </button>
          ) : null}
        </div>
      </div>

      <div className="changelog-filters__groups">
        <div className="changelog-filter-group">
          <span className="changelog-filter-group__label">Category:</span>
          <div
            className="changelog-filter-group__pills"
            role="group"
            aria-label="Filter updates by category"
          >
            <button
              type="button"
              aria-pressed={selectedCategory === 'All'}
              className={`changelog-filter-pill ${
                selectedCategory === 'All' ? 'is-active' : ''
              }`}
              onClick={() => onCategoryChange('All')}
            >
              All
            </button>
            {CHANGELOG_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={selectedCategory === category}
                className={`changelog-filter-pill ${
                  selectedCategory === category ? 'is-active' : ''
                }`}
                onClick={() =>
                  onCategoryChange(
                    selectedCategory === category ? 'All' : category,
                  )
                }
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="changelog-filter-group">
          <span className="changelog-filter-group__label">Status:</span>
          <div
            className="changelog-filter-group__pills"
            role="group"
            aria-label="Filter updates by development status"
          >
            <button
              type="button"
              aria-pressed={selectedStatus === 'All'}
              className={`changelog-filter-pill ${
                selectedStatus === 'All' ? 'is-active' : ''
              }`}
              onClick={() => onStatusChange('All')}
            >
              All
            </button>
            {CHANGELOG_STATUSES.map((status) => (
              <button
                key={status}
                type="button"
                aria-pressed={selectedStatus === status}
                className={`changelog-filter-pill ${
                  selectedStatus === status ? 'is-active' : ''
                }`}
                onClick={() =>
                  onStatusChange(selectedStatus === status ? 'All' : status)
                }
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
