import { useEffect, useRef } from 'react';
import { Check, Hash, Users } from 'lucide-react';
import { animatePanelFade } from '../../../../animations/animationUtils';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { productivityProjects } from '../../productivityData';
import type { StudioProductivityProjectId } from '../../productivityData';
import './ProjectProgress.css';

export interface ProjectProgressProps {
  selectedProjectId: StudioProductivityProjectId;
  onSelectProject: (projectId: StudioProductivityProjectId) => void;
}

export function ProjectProgress({
  selectedProjectId,
  onSelectProject,
}: ProjectProgressProps) {
  const boardRef = useRef<HTMLDivElement>(null);
  const prevProjectRef =
    useRef<StudioProductivityProjectId>(selectedProjectId);

  const activeProject =
    productivityProjects.find((p) => p.id === selectedProjectId) ??
    productivityProjects[0];

  useEffect(() => {
    if (prevProjectRef.current === selectedProjectId) {
      return;
    }
    prevProjectRef.current = selectedProjectId;
    const board = boardRef.current;
    if (!board) return;
    return animatePanelFade(board);
  }, [selectedProjectId]);

  return (
    <div className="prod-subblock prod-projects">
      <div className="prod-subblock__split-head">
        <div className="prod-subblock__header">
          <TextMotion as="p" variant="eyebrow" className="prod-subblock__eyebrow">
            Project Overview
          </TextMotion>
          <TextMotion as="h3" variant="heading" className="prod-subblock__title">
            See the bigger picture.
          </TextMotion>
          <TextMotion
            as="p"
            variant="paragraph"
            delay={0.1}
            className="prod-subblock__desc"
          >
            Track milestones, responsible teams, participants, and recent
            activity in one structured view—giving everyone shared visibility
            into how initiatives move forward.
          </TextMotion>
        </div>

        <div
          className="prod-project-tabs"
          role="tablist"
          aria-label="Project progress previews"
          data-prod-reveal
        >
          {productivityProjects.map((project, index) => {
            const isSelected = project.id === selectedProjectId;
            return (
              <button
                key={project.id}
                id={`prod-proj-tab-${project.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="prod-project-panel"
                tabIndex={isSelected ? 0 : -1}
                className={`prod-project-tab ${
                  isSelected ? 'is-selected' : ''
                }`}
                onClick={() => onSelectProject(project.id)}
                onKeyDown={(e) =>
                  handleTabListKeyDown(
                    e,
                    productivityProjects,
                    index,
                    'prod-proj-tab-',
                    onSelectProject,
                  )
                }
              >
                <span>{project.title}</span>
                <span className="prod-project-tab__team">{project.team}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={boardRef}
        id="prod-project-panel"
        role="tabpanel"
        aria-labelledby={`prod-proj-tab-${activeProject.id}`}
        className="prod-project-board"
      >
        <div className="prod-project-board__header">
          <div className="prod-project-board__intro">
            <div className="prod-project-board__kicker">
              <span>Team: {activeProject.team}</span>
              <span className="prod-project-board__channel">
                <Hash size={12} strokeWidth={1.75} aria-hidden="true" />
                <span>{activeProject.channel.replace('#', '')}</span>
              </span>
            </div>
            <h4 className="prod-project-board__title">{activeProject.title}</h4>
            <p className="prod-project-board__desc">
              {activeProject.description}
            </p>
          </div>

          <div className="prod-project-board__aside">
            <span className="prod-project-board__status">
              {activeProject.statusLabel}
            </span>
            <div className="prod-project-board__participants">
              <Users size={14} strokeWidth={1.75} aria-hidden="true" />
              <div
                className="prod-avatar-stack"
                aria-label="Project participants"
              >
                {activeProject.participants.map((person) => (
                  <span
                    key={person.initials}
                    className="prod-avatar prod-avatar--stack"
                    title={`${person.name} — ${person.role}`}
                  >
                    {person.initials}
                  </span>
                ))}
              </div>
              <span className="prod-project-board__count">
                {activeProject.participants.length} contributors
              </span>
            </div>
          </div>
        </div>

        <div className="prod-progress-block">
          <div className="prod-progress-block__top">
            <span className="prod-progress-block__label">
              {activeProject.illustrativeLabel}
            </span>
            <span className="prod-progress-block__deadline">
              {activeProject.nextDeadline}
            </span>
          </div>
          <div
            className="prod-progress-track"
            role="progressbar"
            aria-valuenow={activeProject.progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${activeProject.title} illustrative sample progress`}
          >
            <div
              className="prod-progress-track__fill"
              style={{ width: `${activeProject.progressPercent}%` }}
            />
          </div>
          <div className="prod-task-breakdown">
            <span>To Do: {activeProject.taskSummary.toDo}</span>
            <span>In Progress: {activeProject.taskSummary.inProgress}</span>
            <span>In Review: {activeProject.taskSummary.inReview}</span>
            <span>Completed: {activeProject.taskSummary.completed}</span>
          </div>
        </div>

        <div className="prod-project-board__columns">
          <div className="prod-project-col">
            <p className="prod-project-col__heading">Milestones</p>
            <ul className="prod-milestones">
              {activeProject.milestones.map((milestone) => {
                const isDone = milestone.status === 'Completed';
                return (
                  <li key={milestone.id} className="prod-milestone">
                    <span
                      className={`prod-milestone__marker ${
                        isDone ? 'is-completed' : ''
                      }`}
                      aria-hidden="true"
                    >
                      {isDone ? <Check size={11} strokeWidth={2.5} /> : null}
                    </span>
                    <div className="prod-milestone__body">
                      <div className="prod-milestone__top">
                        <span className="prod-milestone__title">
                          {milestone.title}
                        </span>
                        <span className="prod-milestone__window">
                          {milestone.window}
                        </span>
                      </div>
                      <p className="prod-milestone__detail">
                        {milestone.detail}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="prod-project-col">
            <p className="prod-project-col__heading">Recent Updates</p>
            <ul className="prod-project-updates">
              {activeProject.recentUpdates.map((update) => (
                <li
                  key={`${update.author}-${update.time}`}
                  className="prod-project-update"
                >
                  <div className="prod-project-update__top">
                    <strong>{update.author}</strong>
                    <span>{update.time}</span>
                  </div>
                  <p className="prod-project-update__note">{update.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
