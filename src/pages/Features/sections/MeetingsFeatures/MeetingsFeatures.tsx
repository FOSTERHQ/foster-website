import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Calendar,
  ListChecks,
  Mic,
  Monitor,
  Users,
  Video,
} from 'lucide-react';
import {
  animatePanelFade,
  animateStaggeredReveal,
} from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { meetingsFeaturesData } from '../../featuresPageData';
import type { MeetingFeatureModeId } from '../../featuresPageData';
import './MeetingsFeatures.css';

const MODE_ICONS: Record<MeetingFeatureModeId, typeof Video> = {
  video: Video,
  voice: Mic,
  discussions: Users,
  coordination: Calendar,
};

export function MeetingsFeatures() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [activeModeId, setActiveModeId] =
    useState<MeetingFeatureModeId>('video');
  const prevModeRef = useRef(activeModeId);

  const activeMode =
    meetingsFeaturesData.modes.find((mode) => mode.id === activeModeId) ??
    meetingsFeaturesData.modes[0];

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-features-reveal]', root);
  }, []);

  useEffect(() => {
    if (prevModeRef.current === activeModeId) {
      return;
    }
    prevModeRef.current = activeModeId;
    const stage = stageRef.current;
    if (!stage) return;
    return animatePanelFade(stage);
  }, [activeModeId]);

  const ActiveIcon = MODE_ICONS[activeMode.id];

  return (
    <section
      ref={sectionRef}
      id="features-meetings"
      className="features-meetings surface-obsidian"
      aria-labelledby="features-meetings-heading"
    >
      <Container className="features-section__inner">
        <div className="features-meetings__top">
          <div className="features-section__header">
            <SectionHeading
              id="features-meetings-heading"
              eyebrow={meetingsFeaturesData.eyebrow}
              title={meetingsFeaturesData.title}
              description={meetingsFeaturesData.description}
              inverse
            />
          </div>

          <p className="features-meetings__status" data-features-reveal>
            <Monitor size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>{meetingsFeaturesData.roadmapNotice}</span>
          </p>
        </div>

        <div
          className="features-meetings__tabs"
          role="tablist"
          aria-label="Planned meeting capabilities"
          data-features-reveal
        >
          {meetingsFeaturesData.modes.map((mode, index) => {
            const Icon = MODE_ICONS[mode.id];
            const isSelected = mode.id === activeModeId;

            return (
              <button
                key={mode.id}
                id={`features-meetings-tab-${mode.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="features-meetings-panel"
                tabIndex={isSelected ? 0 : -1}
                className={`features-meetings__tab ${
                  isSelected ? 'is-selected' : ''
                }`}
                onClick={() => setActiveModeId(mode.id)}
                onKeyDown={(e) =>
                  handleTabListKeyDown(
                    e,
                    meetingsFeaturesData.modes,
                    index,
                    'features-meetings-tab-',
                    setActiveModeId,
                  )
                }
              >
                <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>

        <div
          ref={stageRef}
          id="features-meetings-panel"
          role="tabpanel"
          aria-labelledby={`features-meetings-tab-${activeMode.id}`}
          className="features-meetings__stage"
          data-features-reveal
        >
          <div className="meetings-stage__head">
            <div className="meetings-stage__title-group">
              <span className="features-section__preview-badge">
                <ActiveIcon size={13} strokeWidth={1.75} aria-hidden="true" />
                <span>{activeMode.statusTag}</span>
              </span>
              <h3 className="meetings-stage__title">
                {activeMode.sessionTitle}
              </h3>
              <p className="meetings-stage__summary">{activeMode.summary}</p>
            </div>

            <span className="meetings-stage__preview-label">
              Conceptual Session Preview · Static Representation
            </span>
          </div>

          <div className="meetings-stage__body">
            <div className="meetings-stage__tiles">
              {activeMode.participants.map((person) => (
                <div
                  key={person.name}
                  className={`meetings-stage__tile ${
                    person.speaking ? 'is-speaking' : ''
                  }`}
                >
                  <span className="meetings-stage__avatar" aria-hidden="true">
                    {person.initials}
                  </span>
                  <div className="meetings-stage__person">
                    <p className="meetings-stage__name">{person.name}</p>
                    <p className="meetings-stage__role">
                      {person.role} · {person.audioState}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <aside
              className="meetings-stage__agenda"
              aria-label="Planned session coordination notes"
            >
              <div className="meetings-stage__agenda-head">
                <ListChecks size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>Organized Discussion Outline</span>
              </div>
              <ul className="meetings-stage__agenda-list">
                {activeMode.agendaItems.map((item) => (
                  <li key={item} className="meetings-stage__agenda-item">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="meetings-stage__agenda-note">
                Planned workflow linking voice/video sessions directly with
                channel agendas and follow-up actions.
              </p>
            </aside>
          </div>
        </div>
      </Container>
    </section>
  );
}
