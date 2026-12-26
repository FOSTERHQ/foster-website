import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  CheckSquare,
  FolderKanban,
  MessageSquare,
  Video,
} from 'lucide-react';
import {
  animatePanelFade,
  animateStaggeredReveal,
} from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { smallTeamSolutionsData } from '../../solutionsPageData';
import './SmallTeamSolutions.css';

type SmallTeamModeId = (typeof smallTeamSolutionsData.boardModes)[number]['id'];

export function SmallTeamSolutions() {
  const sectionRef = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  const [activeModeId, setActiveModeId] = useState<SmallTeamModeId>('weekly');
  const prevModeRef = useRef(activeModeId);

  const activeBoard =
    smallTeamSolutionsData.boardModes.find((m) => m.id === activeModeId) ??
    smallTeamSolutionsData.boardModes[0];

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-solutions-reveal]', root);
  }, []);

  useEffect(() => {
    if (prevModeRef.current === activeModeId) {
      return;
    }
    prevModeRef.current = activeModeId;
    const board = boardRef.current;
    if (!board) return;
    return animatePanelFade(board);
  }, [activeModeId]);

  return (
    <section
      ref={sectionRef}
      id="small-teams"
      className="solutions-small-team"
      aria-labelledby="solutions-small-team-heading"
    >
      <Container className="solutions-section__inner">
        <div className="solutions-small-team__top">
          <div className="solutions-section__header">
            <SectionHeading
              id="solutions-small-team-heading"
              eyebrow={smallTeamSolutionsData.eyebrow}
              title={smallTeamSolutionsData.title}
              description={smallTeamSolutionsData.description}
            />
          </div>

          <div
            className="small-team__tabs"
            role="tablist"
            aria-label="Small team scenario views"
            data-solutions-reveal
          >
            {smallTeamSolutionsData.boardModes.map((mode, index) => {
              const isSelected = mode.id === activeModeId;
              return (
                <button
                  key={mode.id}
                  id={`sol-team-tab-${mode.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="sol-team-panel"
                  tabIndex={isSelected ? 0 : -1}
                  className={`small-team__tab ${
                    isSelected ? 'is-selected' : ''
                  }`}
                  onClick={() => setActiveModeId(mode.id)}
                  onKeyDown={(e) =>
                    handleTabListKeyDown(
                      e,
                      smallTeamSolutionsData.boardModes,
                      index,
                      'sol-team-tab-',
                      setActiveModeId,
                    )
                  }
                >
                  {mode.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={boardRef}
          id="sol-team-panel"
          role="tabpanel"
          aria-labelledby={`sol-team-tab-${activeModeId}`}
          className="small-team__board"
          data-solutions-reveal
        >
          <div className="small-team__lane">
            <div className="small-team__lane-head">
              <MessageSquare size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Team & Group Chat</span>
            </div>
            <p className="small-team__lane-title">{activeBoard.chatTitle}</p>
            <p className="small-team__lane-text">{activeBoard.chatSnippet}</p>
          </div>

          <div className="small-team__lane">
            <div className="small-team__lane-head">
              <Video size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Voice & Video Meetings</span>
            </div>
            <p className="small-team__lane-title">{activeBoard.meetingTitle}</p>
            <p className="small-team__lane-text">{activeBoard.meetingDetail}</p>
          </div>

          <div className="small-team__lane">
            <div className="small-team__lane-head">
              <CheckSquare size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Tasks & Shared Resources</span>
            </div>
            <ul className="small-team__tasks">
              {activeBoard.tasks.map((t) => (
                <li key={t.name} className="small-team__task-item">
                  <span>{t.name}</span>
                  <span className="small-team__task-tag">{t.tag}</span>
                </li>
              ))}
            </ul>
            <p className="small-team__resource">
              <FolderKanban size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>{activeBoard.resource}</span>
            </p>
          </div>
        </div>

        <ul className="small-team__highlights" data-solutions-reveal>
          {smallTeamSolutionsData.pillars.map((item) => (
            <li key={item} className="small-team__highlight">
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
