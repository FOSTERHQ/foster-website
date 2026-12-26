import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Bookmark,
  Check,
  FileText,
  MessageSquare,
} from 'lucide-react';
import {
  animatePanelFade,
  animateStaggeredReveal,
} from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { individualSolutionsData } from '../../solutionsPageData';
import type { IndividualInboxView } from '../../solutionsPageData';
import './IndividualSolutions.css';

const INBOX_TABS: ReadonlyArray<{ id: IndividualInboxView; label: string }> = [
  { id: 'priority', label: 'Priority Direct' },
  { id: 'external', label: 'Message Requests' },
  { id: 'collaborators', label: 'Connected Spaces' },
];

export function IndividualSolutions() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [activeView, setActiveView] = useState<IndividualInboxView>('priority');
  const prevViewRef = useRef(activeView);

  const activeThread =
    individualSolutionsData.threads.find((t) => t.view === activeView) ??
    individualSolutionsData.threads[0];

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-solutions-reveal]', root);
  }, []);

  useEffect(() => {
    if (prevViewRef.current === activeView) {
      return;
    }
    prevViewRef.current = activeView;
    const panel = panelRef.current;
    if (!panel) return;
    return animatePanelFade(panel);
  }, [activeView]);

  return (
    <section
      ref={sectionRef}
      id="individuals"
      className="solutions-individual"
      aria-labelledby="solutions-individual-heading"
    >
      <Container className="solutions-section__inner">
        <div className="solutions-individual__grid">
          <div className="solutions-individual__narrative">
            <SectionHeading
              id="solutions-individual-heading"
              eyebrow={individualSolutionsData.eyebrow}
              title={individualSolutionsData.title}
              description={individualSolutionsData.description}
            />

            <ul className="solutions-individual__list" data-solutions-reveal>
              {individualSolutionsData.capabilities.map((item) => (
                <li key={item} className="solutions-individual__list-item">
                  <span
                    className="solutions-individual__check"
                    aria-hidden="true"
                  >
                    <Check size={14} strokeWidth={2} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="solutions-individual__desk surface-obsidian"
            data-solutions-reveal
          >
            <div className="ind-desk__head">
              <div className="ind-desk__title-row">
                <MessageSquare size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>Personal Inbox Workspace · Conceptual Preview</span>
              </div>
              <div
                className="ind-desk__tabs"
                role="tablist"
                aria-label="Individual workspace inbox views"
              >
                {INBOX_TABS.map((tab, index) => {
                  const isSelected = tab.id === activeView;
                  return (
                    <button
                      key={tab.id}
                      id={`sol-ind-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls="sol-ind-panel"
                      tabIndex={isSelected ? 0 : -1}
                      className={`ind-desk__tab ${
                        isSelected ? 'is-selected' : ''
                      }`}
                      onClick={() => setActiveView(tab.id)}
                      onKeyDown={(e) =>
                        handleTabListKeyDown(
                          e,
                          INBOX_TABS,
                          index,
                          'sol-ind-tab-',
                          setActiveView,
                        )
                      }
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              ref={panelRef}
              id="sol-ind-panel"
              role="tabpanel"
              aria-labelledby={`sol-ind-tab-${activeView}`}
              className="ind-desk__panel"
            >
              <div className="ind-desk__thread-meta">
                <h3 className="ind-desk__sender">{activeThread.sender}</h3>
                <span className="ind-desk__badge">
                  {activeThread.contextTag}
                </span>
              </div>

              <p className="ind-desk__message">{activeThread.message}</p>

              <div className="ind-desk__attachment">
                <FileText size={15} strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="ind-desk__file-name">
                    {activeThread.attachmentName}
                  </p>
                  <p className="ind-desk__file-tag">
                    Attached inside conversation thread
                  </p>
                </div>
              </div>

              <div className="ind-desk__note">
                <Bookmark size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>{activeThread.noteSummary}</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
