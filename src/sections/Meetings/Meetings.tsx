import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  FileText,
  Mic,
  Users,
  Video,
} from 'lucide-react';
import {
  animatePanelFade,
  animateStaggeredReveal,
} from '../../animations/animationUtils';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../constants/siteConfig';
import { getProductPillar, meetingModes } from '../../data/productData';
import type { MeetingModeId } from '../../data/productData';
import { handleTabListKeyDown } from '../../hooks/useTabNavigation';
import './Meetings.css';

const MODE_ICONS: Record<MeetingModeId, typeof Video> = {
  video: Video,
  voice: Mic,
  discussions: Users,
  coordination: Calendar,
};

export function Meetings() {
  const pillar = getProductPillar('meetings');
  const [activeModeId, setActiveModeId] = useState<MeetingModeId>('video');

  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const prevModeRef = useRef<MeetingModeId>(activeModeId);

  const activeMode =
    meetingModes.find((mode) => mode.id === activeModeId) ?? meetingModes[0];

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-meetings-reveal]', root);
  }, []);

  useEffect(() => {
    if (prevModeRef.current === activeModeId) {
      return;
    }
    prevModeRef.current = activeModeId;
    const panel = panelRef.current;
    if (!panel) return;
    return animatePanelFade(panel);
  }, [activeModeId]);

  const ActiveIcon = MODE_ICONS[activeMode.id];

  return (
    <section
      ref={sectionRef}
      id="meetings"
      className="meetings-section"
      aria-labelledby="meetings-heading"
    >
      <Container className="meetings-section__inner">
        <div className="meetings-header">
          <SectionHeading
            id="meetings-heading"
            eyebrow={`03 · ${pillar.eyebrow}`}
            title={pillar.title}
            description={pillar.summary}
          />
          <div className="meetings-header__action" data-meetings-reveal>
            <Button
              to={siteConfig.routes.products}
              variant="outline"
              size="md"
              icon={<ArrowRight size={16} strokeWidth={1.75} />}
              iconPosition="right"
            >
              Explore Meetings
            </Button>
          </div>
        </div>

        <div
          className="meetings-tabs"
          role="tablist"
          aria-label="Meeting capabilities"
          data-meetings-reveal
        >
          {meetingModes.map((mode, index) => {
            const Icon = MODE_ICONS[mode.id];
            const isSelected = mode.id === activeModeId;

            return (
              <button
                key={mode.id}
                id={`meetings-tab-${mode.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="meetings-preview-panel"
                tabIndex={isSelected ? 0 : -1}
                className={`meetings-tab ${isSelected ? 'is-selected' : ''}`}
                onClick={() => setActiveModeId(mode.id)}
                onKeyDown={(e) =>
                  handleTabListKeyDown(
                    e,
                    meetingModes,
                    index,
                    'meetings-tab-',
                    setActiveModeId,
                  )
                }
              >
                <span className="meetings-tab__head">
                  <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                  <span>{mode.label}</span>
                </span>
                <span className="meetings-tab__summary">{mode.summary}</span>
              </button>
            );
          })}
        </div>

        <div
          className="meetings-stage surface-obsidian"
          data-meetings-reveal
        >
          <div
            ref={panelRef}
            id="meetings-preview-panel"
            role="tabpanel"
            aria-labelledby={`meetings-tab-${activeMode.id}`}
            className="meetings-stage__grid"
          >
            <div className="meetings-stage__room">
              <div className="meetings-stage__topbar">
                <div className="meetings-stage__session">
                  <span className="meetings-stage__icon" aria-hidden="true">
                    <ActiveIcon size={15} strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="meetings-stage__title">
                      {activeMode.sessionTitle}
                    </p>
                    <p className="meetings-stage__meta">
                      {activeMode.sessionType}
                    </p>
                  </div>
                </div>
                <span className="meetings-stage__pill">
                  {activeMode.linkedChannel}
                </span>
              </div>

              <div className="meetings-stage__tiles">
                {activeMode.participants.map((participant) => (
                  <div
                    key={participant.name}
                    className={`meetings-tile ${
                      participant.speaking ? 'is-speaking' : ''
                    }`}
                  >
                    <span className="meetings-tile__avatar">
                      {participant.initials}
                    </span>
                    <div className="meetings-tile__info">
                      <span className="meetings-tile__name">
                        {participant.name}
                      </span>
                      <span className="meetings-tile__role">
                        {participant.role}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="meetings-stage__agenda">
              <div className="meetings-stage__agenda-head">
                <FileText size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>{activeMode.agendaTitle}</span>
              </div>

              <ol className="meetings-stage__agenda-list">
                {activeMode.agendaItems.map((item, idx) => (
                  <li key={item} className="meetings-stage__agenda-item">
                    <span className="meetings-stage__agenda-num">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>

              <ul
                className="meetings-stage__highlights"
                aria-label="Meetings highlights"
              >
                {pillar.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </Container>
    </section>
  );
}
