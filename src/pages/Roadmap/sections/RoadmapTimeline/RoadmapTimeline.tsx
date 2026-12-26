import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  animatePanelFade,
  animateStaggeredReveal,
} from '../../../../animations/animationUtils';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../../../constants/siteConfig';
import {
  ROADMAP_STATUSES,
  roadmapItems,
  roadmapStatusDefinitions,
} from '../../roadmapData';
import type { RoadmapStatus } from '../../roadmapData';
import './RoadmapTimeline.css';

function getRoadmapStatusClass(status: RoadmapStatus): string {
  switch (status) {
    case 'In Development':
      return 'roadmap-status roadmap-status--in-dev';
    case 'In Preparation':
      return 'roadmap-status roadmap-status--in-prep';
    case 'Planned':
      return 'roadmap-status roadmap-status--planned';
    case 'Completed':
      return 'roadmap-status roadmap-status--completed';
    default:
      return 'roadmap-status roadmap-status--exploring';
  }
}

export function RoadmapTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const [selectedStatus, setSelectedStatus] = useState<'All' | RoadmapStatus>(
    'All',
  );
  const prevStatusRef = useRef(selectedStatus);

  const visibleItems = roadmapItems.filter(
    (item) => selectedStatus === 'All' || item.status === selectedStatus,
  );

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-roadmap-reveal]', root);
  }, []);

  useEffect(() => {
    if (prevStatusRef.current === selectedStatus) {
      return;
    }
    prevStatusRef.current = selectedStatus;
    const el = listRef.current;
    if (!el) return;
    return animatePanelFade(el);
  }, [selectedStatus]);

  return (
    <section
      ref={sectionRef}
      id="roadmap-timeline"
      className="roadmap-timeline"
      aria-labelledby="roadmap-timeline-heading"
    >
      <Container className="roadmap-section__inner">
        <div className="roadmap-timeline__top">
          <div className="roadmap-section__header">
            <SectionHeading
              id="roadmap-timeline-heading"
              eyebrow="Development Roadmap"
              title="Six product areas shaping FOSTER."
              description="Each area outlines intended capability direction and current status without fixed delivery deadlines or synthetic progress percentages."
            />
          </div>
        </div>

        <div
          className="roadmap-status-legend"
          aria-label="Roadmap status key and interactive filter"
          data-roadmap-reveal
        >
          <div className="roadmap-status-legend__pills" role="group" aria-label="Filter roadmap areas by status">
            <button
              type="button"
              aria-pressed={selectedStatus === 'All'}
              className={`roadmap-filter-pill ${
                selectedStatus === 'All' ? 'is-active' : ''
              }`}
              onClick={() => setSelectedStatus('All')}
            >
              All Areas ({roadmapItems.length})
            </button>
            {ROADMAP_STATUSES.map((status) => {
              const count = roadmapItems.filter(
                (i) => i.status === status,
              ).length;
              const isSelected = selectedStatus === status;
              return (
                <button
                  key={status}
                  type="button"
                  aria-pressed={isSelected}
                  className={`roadmap-filter-pill ${
                    isSelected ? 'is-active' : ''
                  }`}
                  onClick={() =>
                    setSelectedStatus(isSelected ? 'All' : status)
                  }
                >
                  {status} ({count})
                </button>
              );
            })}
          </div>

          <ul className="roadmap-status-legend__defs">
            {roadmapStatusDefinitions.map((def) => (
              <li key={def.status} className="roadmap-status-def">
                <span className={getRoadmapStatusClass(def.status)}>
                  <span className="roadmap-status__dot" />
                  {def.status}
                </span>
                <p className="roadmap-status-def__text">{def.summary}</p>
              </li>
            ))}
          </ul>
        </div>

        <div ref={listRef} className="roadmap-timeline__list" data-roadmap-reveal>
          {visibleItems.length === 0 ? (
            <div className="roadmap-timeline__empty" role="status">
              <Info size={24} strokeWidth={1.65} aria-hidden="true" />
              <h3 className="roadmap-timeline__empty-title">
                No {selectedStatus.toLowerCase()} desktop milestones yet
              </h3>
              <p className="roadmap-timeline__empty-desc">
                FOSTER marks roadmap capabilities Completed only after the
                implementation is built and publicly verified. You can review
                ongoing website milestones on the Changelog or reset filters to
                view all active areas.
              </p>
              <div className="roadmap-timeline__empty-actions">
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={() => setSelectedStatus('All')}
                >
                  Show all roadmap areas
                </Button>
                <Button
                  to={siteConfig.routes.changelog}
                  variant="outline"
                  size="md"
                >
                  View Changelog
                </Button>
              </div>
            </div>
          ) : (
            visibleItems.map((item) => (
              <article key={item.id} className="roadmap-row">
                <div className="roadmap-row__meta">
                  <span className="roadmap-row__index">{item.index}</span>
                  <h3 className="roadmap-row__category">{item.category}</h3>
                  <span className={getRoadmapStatusClass(item.status)}>
                    <span className="roadmap-status__dot" />
                    {item.status}
                  </span>
                </div>

                <div className="roadmap-row__body">
                  <h4 className="roadmap-row__title">{item.title}</h4>
                  <p className="roadmap-row__desc">{item.description}</p>

                  {item.highlights && item.highlights.length > 0 ? (
                    <ul className="roadmap-row__highlights">
                      {item.highlights.map((point) => (
                        <li key={point} className="roadmap-row__highlight">
                          <Check size={14} strokeWidth={2} aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <Link to={item.relatedRoute} className="roadmap-row__link">
                    <span>{item.relatedLabel}</span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            ))
          )}
        </div>
      </Container>
    </section>
  );
}
