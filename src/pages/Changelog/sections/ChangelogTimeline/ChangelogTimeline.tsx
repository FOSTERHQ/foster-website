import { useEffect, useRef } from 'react';
import { Check, SearchX } from 'lucide-react';
import { animatePanelFade } from '../../../../animations/animationUtils';
import { Button } from '../../../../components/Button/Button';
import type { ChangelogEntry, ChangelogStatus } from '../../changelogData';
import './ChangelogTimeline.css';

export interface ChangelogTimelineProps {
  entries: readonly ChangelogEntry[];
  searchQuery: string;
  onClearFilters: () => void;
}

function getTimelineStatusClass(status: ChangelogStatus): string {
  if (status === 'In Development') {
    return 'changelog-status-badge changelog-status-badge--dev';
  }
  if (status === 'In Preparation') {
    return 'changelog-status-badge changelog-status-badge--prep';
  }
  if (status === 'Planned') {
    return 'changelog-status-badge changelog-status-badge--planned';
  }
  return 'changelog-status-badge changelog-status-badge--announced';
}

export function ChangelogTimeline({
  entries,
  searchQuery,
  onClearFilters,
}: ChangelogTimelineProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const signature = `${entries.map((e) => e.id).join(',')}`;
  const prevSigRef = useRef(signature);

  useEffect(() => {
    if (prevSigRef.current === signature) {
      return;
    }
    prevSigRef.current = signature;
    const el = listRef.current;
    if (!el) return;
    return animatePanelFade(el);
  }, [signature]);

  if (entries.length === 0) {
    return (
      <div
        id="changelog-timeline-list"
        className="changelog-timeline__empty"
        role="status"
      >
        <SearchX size={28} strokeWidth={1.5} aria-hidden="true" />
        <h3 className="changelog-timeline__empty-title">
          No matching development updates
        </h3>
        <p className="changelog-timeline__empty-desc">
          No milestones matched{' '}
          {searchQuery.trim() ? `"${searchQuery.trim()}"` : 'the selected filters'}.
          Reset active filters to inspect the full timeline.
        </p>
        <Button
          type="button"
          variant="primary"
          size="md"
          onClick={onClearFilters}
        >
          Clear active filters
        </Button>
      </div>
    );
  }

  return (
    <div id="changelog-timeline-list" ref={listRef} className="changelog-timeline">
      {entries.map((entry) => (
        <article key={entry.id} className="timeline-item">
          <div className="timeline-item__rail">
            <span className="timeline-item__date">{entry.date}</span>
            {entry.version ? (
              <span className="timeline-item__version">{entry.version}</span>
            ) : null}
          </div>

          <div className="timeline-item__spine" aria-hidden="true">
            <span className="timeline-item__node" />
          </div>

          <div className="timeline-item__card">
            <div className="timeline-item__badges">
              <span className="timeline-item__category">{entry.category}</span>
              <span className={getTimelineStatusClass(entry.status)}>
                <span className="changelog-status-badge__dot" />
                {entry.status}
              </span>
            </div>

            <h3 className="timeline-item__title">{entry.title}</h3>
            <p className="timeline-item__desc">{entry.description}</p>

            {entry.highlights && entry.highlights.length > 0 ? (
              <ul className="timeline-item__highlights">
                {entry.highlights.map((point) => (
                  <li key={point} className="timeline-item__highlight">
                    <Check size={14} strokeWidth={2} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
