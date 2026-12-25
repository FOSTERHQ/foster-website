import { useEffect, useRef } from 'react';
import { Building2, FolderKanban, Hash, Users } from 'lucide-react';
import { animatePanelFade } from '../../../../animations/animationUtils';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { studioTeams, studioWorkspace } from '../../collaborationData';
import type { StudioTeamId } from '../../collaborationData';
import './TeamDirectory.css';

export interface TeamDirectoryProps {
  selectedTeamId: StudioTeamId;
  onSelectTeam: (teamId: StudioTeamId) => void;
}

export function TeamDirectory({
  selectedTeamId,
  onSelectTeam,
}: TeamDirectoryProps) {
  const detailRef = useRef<HTMLDivElement>(null);
  const prevTeamRef = useRef<StudioTeamId>(selectedTeamId);

  const activeTeam =
    studioTeams.find((team) => team.id === selectedTeamId) ?? studioTeams[0];

  useEffect(() => {
    if (prevTeamRef.current === selectedTeamId) {
      return;
    }
    prevTeamRef.current = selectedTeamId;
    const detail = detailRef.current;
    if (!detail) return;
    return animatePanelFade(detail);
  }, [selectedTeamId]);

  return (
    <div className="collab-subblock collab-teams">
      <div className="collab-subblock__header">
        <TextMotion
          as="p"
          variant="eyebrow"
          className="collab-subblock__eyebrow"
        >
          Teams &amp; Departments
        </TextMotion>
        <TextMotion as="h3" variant="heading" className="collab-subblock__title">
          Every team has a place to work.
        </TextMotion>
        <TextMotion
          as="p"
          variant="paragraph"
          delay={0.1}
          className="collab-subblock__desc"
        >
          Organize departments and working teams inside one coherent structure
          so shared context, discussions, and active projects stay connected
          across the wider organization.
        </TextMotion>
      </div>

      <div className="collab-teams__layout" data-collab-reveal>
        <div className="collab-teams__selector-col">
          <div className="collab-org-root">
            <Building2 size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>{studioWorkspace.name}</span>
            <span className="collab-org-root__meta">4 departments</span>
          </div>

          <div
            className="collab-teams__tablist"
            role="tablist"
            aria-label="Organization teams and departments"
          >
            {studioTeams.map((team, index) => {
              const isSelected = team.id === selectedTeamId;
              return (
                <button
                  key={team.id}
                  id={`team-dir-tab-${team.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="team-directory-panel"
                  tabIndex={isSelected ? 0 : -1}
                  className={`collab-team-tab ${
                    isSelected ? 'is-selected' : ''
                  }`}
                  onClick={() => onSelectTeam(team.id)}
                  onKeyDown={(e) =>
                    handleTabListKeyDown(
                      e,
                      studioTeams,
                      index,
                      'team-dir-tab-',
                      onSelectTeam,
                    )
                  }
                >
                  <div className="collab-team-tab__top">
                    <span className="collab-team-tab__name">{team.name}</span>
                    <span className="collab-team-tab__count">
                      {team.memberCount} members
                    </span>
                  </div>
                  <span className="collab-team-tab__dept">
                    {team.department} · {team.channel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={detailRef}
          id="team-directory-panel"
          role="tabpanel"
          aria-labelledby={`team-dir-tab-${activeTeam.id}`}
          className="collab-team-detail"
        >
          <div className="collab-team-detail__head">
            <div>
              <p className="collab-team-detail__dept">
                {activeTeam.department}
              </p>
              <h4 className="collab-team-detail__name">{activeTeam.name}</h4>
            </div>
            <span className="collab-team-detail__size">
              <Users size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>{activeTeam.memberCount} team members</span>
            </span>
          </div>

          <p className="collab-team-detail__desc">{activeTeam.description}</p>

          <div className="collab-team-detail__context">
            <p className="collab-team-detail__label">Shared Team Context</p>
            <p className="collab-team-detail__summary">
              {activeTeam.contextSummary}
            </p>
          </div>

          <div className="collab-team-detail__columns">
            <div>
              <p className="collab-team-detail__label">Active Members</p>
              <ul className="collab-team-members">
                {activeTeam.members.map((member) => (
                  <li key={member.name} className="collab-team-member">
                    <span className="ws-avatar" aria-hidden="true">
                      {member.initials}
                    </span>
                    <div>
                      <span className="collab-team-member__name">
                        {member.name}
                      </span>
                      <span className="collab-team-member__role">
                        {member.role}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="collab-team-detail__label">
                Connected Projects &amp; Discussions
              </p>
              <ul className="collab-team-links">
                <li className="collab-team-link">
                  <Hash size={14} strokeWidth={1.75} aria-hidden="true" />
                  <span>{activeTeam.channel.replace('#', '')}</span>
                  <span className="collab-team-link__type">Team channel</span>
                </li>
                {activeTeam.projects.map((projectName) => (
                  <li key={projectName} className="collab-team-link">
                    <FolderKanban
                      size={14}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{projectName}</span>
                    <span className="collab-team-link__type">Project</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
