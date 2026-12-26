import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Building2,
  Check,
  Hash,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  animatePanelFade,
  animateStaggeredReveal,
} from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { teamCollaborationData } from '../../featuresPageData';
import type { CollaborationViewId } from '../../featuresPageData';
import './TeamCollaboration.css';

const COLLAB_TABS: ReadonlyArray<{ id: CollaborationViewId; label: string }> = [
  { id: 'departments', label: 'Teams & Departments' },
  { id: 'groups', label: 'Group Collaboration' },
  { id: 'membership', label: 'Invitations & Roles' },
];

export function TeamCollaboration() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [activeView, setActiveView] =
    useState<CollaborationViewId>('departments');
  const prevViewRef = useRef(activeView);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-features-reveal]', root);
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
      id="features-collaboration"
      className="features-collab"
      aria-labelledby="features-collab-heading"
    >
      <Container className="features-section__inner">
        <div className="features-collab__grid">
          <div className="features-collab__workspace" data-features-reveal>
            <div className="collab-board">
              <div className="collab-board__head">
                <div className="collab-board__org">
                  <span className="collab-board__org-icon" aria-hidden="true">
                    <Building2 size={16} strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="collab-board__org-name">
                      {teamCollaborationData.workspaceName}
                    </p>
                    <p className="collab-board__org-tag">
                      {teamCollaborationData.workspaceTagline}
                    </p>
                  </div>
                </div>
                <span className="features-section__preview-badge features-section__preview-badge--light">
                  <span className="features-section__preview-dot" />
                  Conceptual Preview
                </span>
              </div>

              <div
                className="collab-board__tabs"
                role="tablist"
                aria-label="Workspace structure preview views"
              >
                {COLLAB_TABS.map((tab, index) => {
                  const isSelected = tab.id === activeView;
                  return (
                    <button
                      key={tab.id}
                      id={`features-collab-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls="features-collab-panel"
                      tabIndex={isSelected ? 0 : -1}
                      className={`collab-board__tab ${
                        isSelected ? 'is-selected' : ''
                      }`}
                      onClick={() => setActiveView(tab.id)}
                      onKeyDown={(e) =>
                        handleTabListKeyDown(
                          e,
                          COLLAB_TABS,
                          index,
                          'features-collab-tab-',
                          setActiveView,
                        )
                      }
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div
                ref={panelRef}
                id="features-collab-panel"
                role="tabpanel"
                aria-labelledby={`features-collab-tab-${activeView}`}
                className="collab-board__panel"
              >
                {activeView === 'departments' ? (
                  <ul className="collab-board__items">
                    {teamCollaborationData.teams.map((team) => (
                      <li key={team.id} className="collab-board__card">
                        <div className="collab-board__card-head">
                          <div>
                            <p className="collab-board__card-dept">
                              {team.department}
                            </p>
                            <h3 className="collab-board__card-title">
                              {team.name}
                            </h3>
                          </div>
                          <span className="collab-board__pill">
                            {team.memberCount}
                          </span>
                        </div>
                        <p className="collab-board__card-summary">
                          {team.summary}
                        </p>
                        <p className="collab-board__card-space">
                          <Hash size={13} strokeWidth={1.75} aria-hidden="true" />
                          <span>Space: {team.channel}</span>
                        </p>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {activeView === 'groups' ? (
                  <ul className="collab-board__items">
                    {teamCollaborationData.groups.map((group) => (
                      <li key={group.id} className="collab-board__card">
                        <div className="collab-board__card-head">
                          <div>
                            <p className="collab-board__card-dept">
                              {group.department}
                            </p>
                            <h3 className="collab-board__card-title">
                              {group.name}
                            </h3>
                          </div>
                          <span className="collab-board__pill">
                            <Users size={12} strokeWidth={1.75} aria-hidden="true" />
                            <span>{group.memberCount}</span>
                          </span>
                        </div>
                        <p className="collab-board__card-summary">
                          {group.summary}
                        </p>
                        <p className="collab-board__card-space">
                          <Hash size={13} strokeWidth={1.75} aria-hidden="true" />
                          <span>Shared Space: {group.channel}</span>
                        </p>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {activeView === 'membership' ? (
                  <ul className="collab-board__member-list">
                    {teamCollaborationData.members.map((member) => (
                      <li key={member.name} className="collab-board__member-row">
                        <div className="collab-board__member-main">
                          <p className="collab-board__member-name">
                            {member.name}
                          </p>
                          <p className="collab-board__member-status">
                            {member.team} · {member.status}
                          </p>
                        </div>
                        <span
                          className={`collab-board__role-badge ${
                            member.role === 'Invited' ? 'is-invited' : ''
                          }`}
                        >
                          {member.role === 'Invited' ? (
                            <UserPlus
                              size={12}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          ) : null}
                          <span>{member.role}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </div>

          <div className="features-collab__narrative">
            <SectionHeading
              id="features-collab-heading"
              eyebrow={teamCollaborationData.eyebrow}
              title={teamCollaborationData.title}
              description={teamCollaborationData.description}
            />

            <ul className="features-collab__list" data-features-reveal>
              {teamCollaborationData.capabilities.map((capability) => (
                <li key={capability} className="features-collab__list-item">
                  <span
                    className="features-collab__check"
                    aria-hidden="true"
                  >
                    <Check size={14} strokeWidth={2} />
                  </span>
                  <span>{capability}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
