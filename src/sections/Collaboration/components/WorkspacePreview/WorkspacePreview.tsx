import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  FileText,
  FolderKanban,
  Hash,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { animatePanelFade } from '../../../../animations/animationUtils';
import { Logo } from '../../../../components/Logo/Logo';
import {
  collaborationActivityFeed,
  sharedResourcesList,
  studioMembersList,
  studioProjects,
  studioTeams,
  studioWorkspace,
  workspaceSettingsItems,
} from '../../collaborationData';
import type {
  StudioProjectId,
  StudioTeamId,
  WorkspaceNavId,
} from '../../collaborationData';
import { WorkspaceSidebar } from '../WorkspaceSidebar/WorkspaceSidebar';
import './WorkspacePreview.css';

export interface WorkspacePreviewProps {
  selectedTeamId: StudioTeamId;
  onSelectTeam: (teamId: StudioTeamId) => void;
  selectedProjectId: StudioProjectId;
  onSelectProject: (projectId: StudioProjectId) => void;
}

export function WorkspacePreview({
  selectedTeamId,
  onSelectTeam,
  selectedProjectId,
  onSelectProject,
}: WorkspacePreviewProps) {
  const [activeNav, setActiveNav] = useState<WorkspaceNavId>('overview');
  const [selectedTaskId, setSelectedTaskId] = useState<string>(
    studioProjects[0].tasks[0].id,
  );

  const panelRef = useRef<HTMLDivElement>(null);
  const prevNavRef = useRef<WorkspaceNavId>(activeNav);

  useEffect(() => {
    if (prevNavRef.current === activeNav) {
      return;
    }
    prevNavRef.current = activeNav;
    const panel = panelRef.current;
    if (!panel) return;
    return animatePanelFade(panel);
  }, [activeNav]);

  const activeTeam =
    studioTeams.find((t) => t.id === selectedTeamId) ?? studioTeams[0];
  const activeProject =
    studioProjects.find((p) => p.id === selectedProjectId) ?? studioProjects[0];
  const activeTask =
    activeProject.tasks.find((task) => task.id === selectedTaskId) ??
    activeProject.tasks[0];

  const handleOpenTeam = (teamId: StudioTeamId) => {
    onSelectTeam(teamId);
    setActiveNav('teams');
  };

  const handleOpenProject = (projectId: StudioProjectId) => {
    const project =
      studioProjects.find((p) => p.id === projectId) ?? studioProjects[0];
    onSelectProject(projectId);
    setSelectedTaskId(project.tasks[0].id);
    setActiveNav('projects');
  };

  return (
    <div className="collab-workspace" data-collab-reveal>
      <div className="collab-workspace__chrome">
        <div className="collab-workspace__chrome-brand">
          <Logo
            variant="symbol-white"
            size="sm"
            alt=""
            className="collab-workspace__chrome-symbol"
          />
          <span className="collab-workspace__chrome-name">
            FOSTER Desktop — {studioWorkspace.name}
          </span>
        </div>

        <div className="collab-workspace__search" aria-hidden="true">
          <Search size={13} strokeWidth={1.75} />
          <span>Search teams, projects, or shared resources</span>
        </div>

        <span className="collab-workspace__chrome-tag">
          Conceptual workspace preview
        </span>
      </div>

      <div className="collab-workspace__shell">
        <WorkspaceSidebar activeNav={activeNav} onSelectNav={setActiveNav} />

        <div
          ref={panelRef}
          id="workspace-preview-panel"
          role="tabpanel"
          aria-labelledby={`ws-nav-${activeNav}`}
          className="collab-workspace__canvas"
        >
          {activeNav === 'overview' ? (
            <div className="ws-view">
              <div className="ws-view__header">
                <div>
                  <p className="ws-view__eyebrow">Workspace Overview</p>
                  <h3 className="ws-view__title">{studioWorkspace.name}</h3>
                  <p className="ws-view__desc">{studioWorkspace.description}</p>
                </div>
                <span className="ws-badge">4 Teams · 3 Projects</span>
              </div>

              <div className="ws-overview-grid">
                <div className="ws-panel">
                  <div className="ws-panel__head">
                    <h4 className="ws-panel__title">Teams</h4>
                    <button
                      type="button"
                      className="ws-inline-action"
                      onClick={() => setActiveNav('teams')}
                    >
                      <span>View all</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                  <ul className="ws-list">
                    {studioTeams.map((team) => (
                      <li key={team.id}>
                        <button
                          type="button"
                          className={`ws-row-btn ${
                            team.id === selectedTeamId ? 'is-highlighted' : ''
                          }`}
                          onClick={() => handleOpenTeam(team.id)}
                        >
                          <span className="ws-row-btn__main">
                            <span className="ws-row-btn__title">
                              {team.name}
                            </span>
                            <span className="ws-row-btn__sub">
                              {team.channel} · {team.projects[0]}
                            </span>
                          </span>
                          <span className="ws-row-btn__meta">
                            {team.memberCount} members
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="ws-panel">
                  <div className="ws-panel__head">
                    <h4 className="ws-panel__title">Active Projects</h4>
                    <button
                      type="button"
                      className="ws-inline-action"
                      onClick={() => setActiveNav('projects')}
                    >
                      <span>Inspect</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                  <ul className="ws-list">
                    {studioProjects.map((project) => (
                      <li key={project.id}>
                        <button
                          type="button"
                          className={`ws-row-btn ${
                            project.id === selectedProjectId
                              ? 'is-highlighted'
                              : ''
                          }`}
                          onClick={() => handleOpenProject(project.id)}
                        >
                          <span className="ws-row-btn__main">
                            <span className="ws-row-btn__title">
                              {project.name}
                            </span>
                            <span className="ws-row-btn__sub">
                              {project.teamName} · {project.channel}
                            </span>
                          </span>
                          <span className="ws-status-pill">
                            {project.status.split(' · ')[0]}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="ws-panel">
                <div className="ws-panel__head">
                  <h4 className="ws-panel__title">Recent Collaboration</h4>
                  <span className="ws-panel__meta">
                    Connected teams, discussions &amp; files
                  </span>
                </div>
                <ul className="ws-activity-list">
                  {collaborationActivityFeed.slice(0, 2).map((act) => (
                    <li key={act.id} className="ws-activity-row">
                      <span className="ws-avatar" aria-hidden="true">
                        {act.initials}
                      </span>
                      <div className="ws-activity-row__body">
                        <p className="ws-activity-row__line">
                          <strong>{act.person}</strong> · {act.team} in{' '}
                          <span>{act.project}</span>
                        </p>
                        <p className="ws-activity-row__note">{act.summary}</p>
                      </div>
                      <span className="ws-activity-row__time">{act.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}

          {activeNav === 'teams' ? (
            <div className="ws-view">
              <div className="ws-view__header">
                <div>
                  <p className="ws-view__eyebrow">Teams &amp; Departments</p>
                  <h3 className="ws-view__title">{activeTeam.name}</h3>
                  <p className="ws-view__desc">{activeTeam.description}</p>
                </div>
                <span className="ws-badge">
                  {activeTeam.memberCount} members
                </span>
              </div>

              <div className="ws-pill-tabs" role="group" aria-label="Select studio team">
                {studioTeams.map((team) => (
                  <button
                    key={team.id}
                    type="button"
                    aria-pressed={team.id === selectedTeamId}
                    className={`ws-pill-tab ${
                      team.id === selectedTeamId ? 'is-active' : ''
                    }`}
                    onClick={() => onSelectTeam(team.id)}
                  >
                    {team.name}
                  </button>
                ))}
              </div>

              <div className="ws-overview-grid">
                <div className="ws-panel">
                  <div className="ws-panel__head">
                    <h4 className="ws-panel__title">Team Members</h4>
                    <span className="ws-panel__meta">
                      {activeTeam.department}
                    </span>
                  </div>
                  <ul className="ws-member-grid">
                    {activeTeam.members.map((member) => (
                      <li key={member.name} className="ws-member-card">
                        <span className="ws-avatar" aria-hidden="true">
                          {member.initials}
                        </span>
                        <div>
                          <p className="ws-member-card__name">{member.name}</p>
                          <p className="ws-member-card__role">{member.role}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="ws-panel">
                  <div className="ws-panel__head">
                    <h4 className="ws-panel__title">Connected Context</h4>
                    <span className="ws-panel__meta">
                      {activeTeam.channel}
                    </span>
                  </div>
                  <p className="ws-panel__copy">{activeTeam.contextSummary}</p>
                  <div className="ws-tags">
                    {activeTeam.projects.map((projectName) => (
                      <span key={projectName} className="ws-tag">
                        <FolderKanban size={12} aria-hidden="true" />
                        <span>{projectName}</span>
                      </span>
                    ))}
                    <span className="ws-tag">
                      <Hash size={12} aria-hidden="true" />
                      <span>{activeTeam.channel.replace('#', '')}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {activeNav === 'projects' ? (
            <div className="ws-view">
              <div className="ws-view__header">
                <div>
                  <p className="ws-view__eyebrow">Project Workspace</p>
                  <h3 className="ws-view__title">{activeProject.name}</h3>
                  <p className="ws-view__desc">{activeProject.description}</p>
                </div>
                <span className="ws-badge">{activeProject.teamName}</span>
              </div>

              <div
                className="ws-pill-tabs"
                role="group"
                aria-label="Switch workspace project"
              >
                {studioProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    aria-pressed={project.id === selectedProjectId}
                    className={`ws-pill-tab ${
                      project.id === selectedProjectId ? 'is-active' : ''
                    }`}
                    onClick={() => handleOpenProject(project.id)}
                  >
                    {project.name}
                  </button>
                ))}
              </div>

              <div className="ws-overview-grid">
                <div className="ws-panel">
                  <div className="ws-panel__head">
                    <h4 className="ws-panel__title">Task Overview</h4>
                    <span className="ws-panel__meta">
                      Select task to inspect
                    </span>
                  </div>
                  <ul className="ws-list">
                    {activeProject.tasks.map((task) => {
                      const isSelected = task.id === activeTask.id;
                      const isDone = task.status === 'Completed';
                      return (
                        <li key={task.id}>
                          <button
                            type="button"
                            aria-pressed={isSelected}
                            className={`ws-task-btn ${
                              isSelected ? 'is-selected' : ''
                            }`}
                            onClick={() => setSelectedTaskId(task.id)}
                          >
                            <span
                              className={`ws-task-check ${
                                isDone ? 'is-done' : ''
                              }`}
                              aria-hidden="true"
                            >
                              {isDone ? (
                                <Check size={11} strokeWidth={2.25} />
                              ) : null}
                            </span>
                            <span className="ws-task-btn__title">
                              {task.title}
                            </span>
                            <span className="ws-status-pill">{task.status}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="ws-panel">
                  <div className="ws-panel__head">
                    <h4 className="ws-panel__title">Task Context</h4>
                    <span className="ws-panel__meta">{activeTask.owner}</span>
                  </div>
                  <p className="ws-task-detail__title">{activeTask.title}</p>
                  <p className="ws-panel__copy">{activeTask.detail}</p>
                  <div className="ws-tags">
                    <span className="ws-tag">
                      <Hash size={12} aria-hidden="true" />
                      <span>{activeTask.discussionRef}</span>
                    </span>
                    <span className="ws-tag">
                      <FileText size={12} aria-hidden="true" />
                      <span>{activeTask.resource}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {activeNav === 'resources' ? (
            <div className="ws-view">
              <div className="ws-view__header">
                <div>
                  <p className="ws-view__eyebrow">Shared Resources</p>
                  <h3 className="ws-view__title">
                    Studio Specifications &amp; Briefs
                  </h3>
                  <p className="ws-view__desc">
                    Documents and working references organized by team and
                    project inside {studioWorkspace.name}.
                  </p>
                </div>
                <span className="ws-badge">5 Files</span>
              </div>

              <div className="ws-panel">
                <ul className="ws-list">
                  {sharedResourcesList.map((resource) => (
                    <li key={resource.name} className="ws-static-row">
                      <span className="ws-resource-left">
                        <FileText size={15} strokeWidth={1.75} aria-hidden="true" />
                        <span>
                          <span className="ws-row-btn__title">
                            {resource.name}
                          </span>
                          <span className="ws-row-btn__sub">
                            {resource.team} · {resource.project}
                          </span>
                        </span>
                      </span>
                      <span className="ws-row-btn__meta">
                        {resource.updated}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}

          {activeNav === 'members' ? (
            <div className="ws-view">
              <div className="ws-view__header">
                <div>
                  <p className="ws-view__eyebrow">Workspace Directory</p>
                  <h3 className="ws-view__title">
                    People across {studioWorkspace.name}
                  </h3>
                  <p className="ws-view__desc">
                    Teammates connected across departments, channels, and active
                    projects.
                  </p>
                </div>
                <span className="ws-badge">12 Members</span>
              </div>

              <div className="ws-panel">
                <ul className="ws-member-directory">
                  {studioMembersList.map((member) => {
                    const team = studioTeams.find((t) => t.id === member.teamId);
                    return (
                      <li key={member.id} className="ws-static-row">
                        <span className="ws-resource-left">
                          <span
                            className={`ws-avatar ${
                              member.mutedAvatar ? 'ws-avatar--muted' : ''
                            }`}
                            aria-hidden="true"
                          >
                            {member.initials}
                          </span>
                          <span>
                            <span className="ws-row-btn__title">
                              {member.name}
                            </span>
                            <span className="ws-row-btn__sub">
                              {member.role} · {team?.name}
                            </span>
                          </span>
                        </span>
                        <span className="ws-row-btn__meta">
                          {member.projects[0]}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          ) : null}

          {activeNav === 'settings' ? (
            <div className="ws-view">
              <div className="ws-view__header">
                <div>
                  <p className="ws-view__eyebrow">Workspace Settings</p>
                  <h3 className="ws-view__title">
                    Governance &amp; Workspace Defaults
                  </h3>
                  <p className="ws-view__desc">
                    Conceptual configuration showing how {studioWorkspace.name}{' '}
                    structures team boundaries and linked discussions.
                  </p>
                </div>
                <span className="ws-badge">
                  <SlidersHorizontal size={12} aria-hidden="true" />
                  <span>Read-only preview</span>
                </span>
              </div>

              <div className="ws-panel">
                <ul className="ws-settings-list">
                  {workspaceSettingsItems.map((setting) => (
                    <li key={setting.label} className="ws-setting-row">
                      <div className="ws-setting-row__head">
                        <span className="ws-row-btn__title">
                          {setting.label}
                        </span>
                        <span className="ws-status-pill">{setting.value}</span>
                      </div>
                      <p className="ws-panel__copy">{setting.note}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
