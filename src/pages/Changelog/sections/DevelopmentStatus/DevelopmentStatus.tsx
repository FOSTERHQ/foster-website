import { useLayoutEffect, useRef } from 'react';
import { Filter } from 'lucide-react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { scrollToTarget } from '../../../../utils/scrollUtils';
import {
  changelogEntries,
  developmentStatusCards,
} from '../../changelogData';
import type { ChangelogStatus } from '../../changelogData';
import './DevelopmentStatus.css';

export interface DevelopmentStatusProps {
  activeStatus: 'All' | ChangelogStatus;
  onSelectStatus: (status: 'All' | ChangelogStatus) => void;
}

function getStatusBadgeClass(status: ChangelogStatus): string {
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

export function DevelopmentStatus({
  activeStatus,
  onSelectStatus,
}: DevelopmentStatusProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-changelog-reveal]', root);
  }, []);

  const handleCardClick = (status: ChangelogStatus) => {
    const next = activeStatus === status ? 'All' : status;
    onSelectStatus(next);
    if (next !== 'All') {
      scrollToTarget('changelog-timeline-section');
    }
  };

  return (
    <section
      ref={sectionRef}
      id="development-status"
      className="dev-status surface-subtle"
      aria-labelledby="dev-status-heading"
    >
      <Container className="changelog-section__inner">
        <div className="changelog-section__header">
          <SectionHeading
            id="dev-status-heading"
            eyebrow="Development Status"
            title="Clear labels for every stage."
            description="Every entry in the FOSTER changelog carries an explicit development state so visitors always know what is actively being built versus planned."
          />
        </div>

        <div className="dev-status__grid">
          {developmentStatusCards.map((card) => {
            const count = changelogEntries.filter(
              (entry) => entry.status === card.status,
            ).length;
            const isSelected = activeStatus === card.status;

            return (
              <button
                key={card.status}
                type="button"
                aria-pressed={isSelected}
                className={`dev-status-card ${isSelected ? 'is-selected' : ''}`}
                data-changelog-reveal
                onClick={() => handleCardClick(card.status)}
              >
                <div className="dev-status-card__top">
                  <span className={getStatusBadgeClass(card.status)}>
                    <span className="changelog-status-badge__dot" />
                    {card.status}
                  </span>
                  <span className="dev-status-card__count">
                    {count} {count === 1 ? 'entry' : 'entries'}
                  </span>
                </div>

                <h3 className="dev-status-card__title">{card.status}</h3>
                <p className="dev-status-card__desc">{card.summary}</p>

                <span className="dev-status-card__action">
                  <Filter size={13} strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    {isSelected
                      ? 'Showing this stage below'
                      : `Filter by ${card.status}`}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
