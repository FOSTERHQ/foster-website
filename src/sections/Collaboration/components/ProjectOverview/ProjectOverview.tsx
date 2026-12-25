import { useEffect, useRef, useState } from 'react';
import { Check, FileText, Hash, Users } from 'lucide-react';
import { animatePanelFade } from '../../../../animations/animationUtils';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { studioProjects } from '../../collaborationData';
import type { StudioProjectId } from '../../collaborationData';
import './ProjectOverview.css';

export interface ProjectOverviewProps {
  selectedProjectId: StudioProjectId;
  onSelectProject: (projectId: StudioProjectId) => void;
}

export function ProjectOverview({
  selectedProjectId,
  onSelectProject,
}: ProjectOverviewProps) {
  const activeProject =
    studioProjects.find((p) => p.id === selectedProjectId) ?? studioProjects[0];

  const [selectedTaskId, setSelectedTaskId] = useState<string>(
    activeProject.tasks[0].id,
  );

  const projectRef = useRef<HTMLDivElement>(null);
  const taskDetailRef = useRef<HTMLDivElement>(null);
  const prevProjectRef = useRef<StudioProjectId>(selectedProjectId);
  const prevTaskRef = useRef<string>(selectedTaskId);

  const activeTask =
    activeProject.tasks.find((t) => t.id === selectedTaskId) ??
    activeProject.tasks[0];

  useEffect(() => {
    if (prevProjectRef.current === selectedProjectId) {
      return;
    }
    prevProjectRef.current = selectedProjectId;
    const panel = projectRef.current;
    if (!panel) return;
    return animatePanelFade(panel);
  }, [selectedProjectId]);

  useEffect(() => {
    if (prevTaskRef.current === activeTask.id) {
      return;
    }
    prevTaskRef.current = activeTask.id;
    const detail = taskDetailRef.current;
    if (!detail) return;
    return animatePanelFade(detail);
  }, [activeTask.id]);

  const handleProjectSelect = (projectId: StudioProjectId) => {
    const targetProject =
      studioProjects.find((p) => p.id === projectId) ?? studioProjects[0];
    onSelectProject(projectId);
    setSelectedTaskId(targetProject.tasks[0].id);
  };

  return (
    <div className="collab-subblock collab-projects">
      <div className="collab-projects__top">
        <div className="collab-subblock__header">
          <TextMotion
            as="p"
            variant="eyebrow"
            className="collab-subblock__eyebrow"
          >
            Project Coordination
          </TextMotion>
          <TextMotion
            as="h3"
            variant="heading"
            className="collab-subblock__title"
          >
            Move projects forward, together.
          </TextMotion>
          <TextMotion
            as="p"
            variant="paragraph"
            delay={0.1}
            className="collab-subblock__desc"
          >
            Every project in FOSTER connects an owning team, active
            participants, task progress, recent updates, and shared files inside
            one transparent view.
          </TextMotion>
        </div>

        <div
          className="collab-projects__switcher"
          role="tablist"
          aria-label="Project coordination previews"
        >
          {studioProjects.map((project, index) => {
            const isSelected = project.id === selectedProjectId;
            return (
              <button
                key={project.id}
                id={`proj-switch-${project.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="project-coordination-panel"
                tabIndex={isSelected ? 0 : -1}
                className={`collab-project-pill ${
                  isSelected ? 'is-selected' : ''
                }`}
                onClick={() => handleProjectSelect(project.id)}
                onKeyDown={(e) =>
                  handleTabListKeyDown(
                    e,
                    studioProjects,
                    index,
                    'proj-switch-',
                    handleProjectSelect,
                  )
                }
              >
                <span>{project.name}</span>
                <span className="collab-project-pill__team">
                  {project.teamName}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={projectRef}
        id="project-coordination-panel"
        role="tabpanel"
        aria-labelledby={`proj-switch-${activeProject.id}`}
        className="collab-project-board surface-obsidian"
      >
        <div className="collab-project-board__header">
          <div className="collab-project-board__intro">
            <div className="collab-project-board__meta">
              <span className="collab-project-board__team">
                Team: {activeProject.teamName}
              </span>
              <span className="collab-project-board__channel">
                <Hash size={13} aria-hidden="true" />
                <span>{activeProject.channel.replace('#', '')}</span>
              </span>
            </div>
            <h4 className="collab-project-board__title">
              {activeProject.name}
            </h4>
            <p className="collab-project-board__desc">
              {activeProject.description}
            </p>
          </div>

          <div className="collab-project-board__aside">
            <span className="collab-project-board__status">
              {activeProject.status}
            </span>
            <div className="collab-project-board__participants">
              <Users size={14} strokeWidth={1.75} aria-hidden="true" />
              <div className="collab-avatar-stack">
                {activeProject.participants.map((person) => (
                  <span
                    key={person.name}
                    className="collab-avatar-chip"
                    title={`${person.name} — ${person.role}`}
                  >
                    {person.initials}
                  </span>
                ))}
              </div>
              <span className="collab-project-board__count">
                {activeProject.participants.length} participants
              </span>
            </div>
          </div>
        </div>

        <div className="collab-project-board__grid">
          <div className="collab-project-tasks">
            <div className="collab-project-block__head">
              <h5 className="collab-project-block__label">Task Overview</h5>
              <span className="collab-project-block__hint">
                Select a task to inspect
              </span>
            </div>

            <ul className="collab-project-tasks__list">
              {activeProject.tasks.map((task) => {
                const isSelected = task.id === activeTask.id;
                const isDone = task.status === 'Completed';
                return (
                  <li key={task.id}>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      className={`collab-project-task ${
                        isSelected ? 'is-selected' : ''
                      }`}
                      onClick={() => setSelectedTaskId(task.id)}
                    >
                      <span
                        className={`collab-project-task__check ${
                          isDone ? 'is-done' : ''
                        }`}
                        aria-hidden="true"
                      >
                        {isDone ? (
                          <Check size={11} strokeWidth={2.25} />
                        ) : null}
                      </span>
                      <span className="collab-project-task__title">
                        {task.title}
                      </span>
                      <span className="collab-project-task__status">
                        {task.status}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div
              ref={taskDetailRef}
              className="collab-project-task-detail"
              aria-live="polite"
            >
              <div className="collab-project-task-detail__head">
                <span className="collab-project-task-detail__owner">
                  <span className="collab-avatar-chip" aria-hidden="true">
                    {activeTask.ownerInitials}
                  </span>
                  <span>{activeTask.owner}</span>
                </span>
                <span className="collab-project-task-detail__ref">
                  {activeTask.discussionRef}
                </span>
              </div>
              <p className="collab-project-task-detail__copy">
                {activeTask.detail}
              </p>
            </div>
          </div>

          <div className="collab-project-context">
            <div className="collab-project-updates">
              <h5 className="collab-project-block__label">Recent Updates</h5>
              <ul className="collab-project-updates__list">
                {activeProject.recentUpdates.map((update) => (
                  <li key={update.note} className="collab-project-update">
                    <div className="collab-project-update__meta">
                      <strong>{update.author}</strong>
                      <span>{update.time}</span>
                    </div>
                    <p className="collab-project-update__note">{update.note}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="collab-project-resources">
              <h5 className="collab-project-block__label">Shared Files</h5>
              <ul className="collab-project-resources__list">
                {activeProject.resources.map((file) => (
                  <li key={file.name} className="collab-project-resource">
                    <FileText size={14} strokeWidth={1.75} aria-hidden="true" />
                    <div className="collab-project-resource__info">
                      <span className="collab-project-resource__name">
                        {file.name}
                      </span>
                      <span className="collab-project-resource__meta">
                        {file.kind} · {file.updated}
                      </span>
                    </div>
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
