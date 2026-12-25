import { useEffect, useRef, useState } from 'react';
import { Calendar, Check, FileText, Flag, FolderKanban } from 'lucide-react';
import { animatePanelFade } from '../../../../animations/animationUtils';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import {
  productivityTasks,
  taskStatusFilters,
} from '../../productivityData';
import type { TaskStatusFilterId } from '../../productivityData';
import './TaskPreview.css';

export function TaskPreview() {
  const [statusFilter, setStatusFilter] = useState<TaskStatusFilterId>('all');
  const [selectedTaskId, setSelectedTaskId] = useState<string>(
    productivityTasks[0].id,
  );

  const detailRef = useRef<HTMLDivElement>(null);
  const prevTaskIdRef = useRef<string>(selectedTaskId);

  const activeFilterObj =
    taskStatusFilters.find((f) => f.id === statusFilter) ??
    taskStatusFilters[0];

  const visibleTasks = activeFilterObj.status
    ? productivityTasks.filter((t) => t.status === activeFilterObj.status)
    : productivityTasks;

  const activeTask =
    visibleTasks.find((t) => t.id === selectedTaskId) ??
    visibleTasks[0] ??
    productivityTasks[0];

  useEffect(() => {
    if (prevTaskIdRef.current === activeTask.id) {
      return;
    }
    prevTaskIdRef.current = activeTask.id;
    const detail = detailRef.current;
    if (!detail) return;
    return animatePanelFade(detail);
  }, [activeTask.id]);

  const handleFilterChange = (nextFilter: TaskStatusFilterId) => {
    setStatusFilter(nextFilter);
    const filterObj = taskStatusFilters.find((f) => f.id === nextFilter);
    const nextList = filterObj?.status
      ? productivityTasks.filter((t) => t.status === filterObj.status)
      : productivityTasks;
    if (nextList.length > 0 && !nextList.some((t) => t.id === selectedTaskId)) {
      setSelectedTaskId(nextList[0].id);
    }
  };

  return (
    <div className="prod-subblock prod-tasks">
      <div className="prod-subblock__split-head">
        <div className="prod-subblock__header">
          <TextMotion as="p" variant="eyebrow" className="prod-subblock__eyebrow">
            Task Management
          </TextMotion>
          <TextMotion as="h3" variant="heading" className="prod-subblock__title">
            Know what needs to happen next.
          </TextMotion>
          <TextMotion
            as="p"
            variant="paragraph"
            delay={0.1}
            className="prod-subblock__desc"
          >
            Connect every deliverable to its owner, priority level, due date,
            linked files, and originating project so handoffs happen cleanly
            without status guesswork.
          </TextMotion>
        </div>

        <div
          className="prod-filter-tabs"
          role="tablist"
          aria-label="Filter tasks by status"
          data-prod-reveal
        >
          {taskStatusFilters.map((filter, index) => {
            const isSelected = filter.id === statusFilter;
            return (
              <button
                key={filter.id}
                id={`task-filter-${filter.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="task-preview-panel"
                tabIndex={isSelected ? 0 : -1}
                className={`prod-filter-pill ${
                  isSelected ? 'is-selected' : ''
                }`}
                onClick={() => handleFilterChange(filter.id)}
                onKeyDown={(e) =>
                  handleTabListKeyDown(
                    e,
                    taskStatusFilters,
                    index,
                    'task-filter-',
                    handleFilterChange,
                  )
                }
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="task-preview-panel"
        role="tabpanel"
        aria-labelledby={`task-filter-${statusFilter}`}
        className="prod-tasks__grid"
      >
        <div className="prod-tasks__list" role="region" aria-label="Task list">
          {visibleTasks.map((task) => {
            const isSelected = task.id === activeTask.id;
            const isDone = task.status === 'Completed';
            return (
              <button
                key={task.id}
                type="button"
                aria-pressed={isSelected}
                className={`prod-task-row ${isSelected ? 'is-selected' : ''}`}
                onClick={() => setSelectedTaskId(task.id)}
              >
                <span
                  className={`prod-check-box ${isDone ? 'is-completed' : ''}`}
                  aria-hidden="true"
                >
                  {isDone ? <Check size={12} strokeWidth={2.5} /> : null}
                </span>

                <div className="prod-task-row__content">
                  <div className="prod-task-row__top">
                    <span className="prod-task-row__title">{task.title}</span>
                    <span className="prod-task-row__status">{task.status}</span>
                  </div>
                  <div className="prod-task-row__meta">
                    <span>{task.projectName}</span>
                    <span>·</span>
                    <span>{task.assignee}</span>
                    <span>·</span>
                    <span>{task.priority} priority</span>
                    <span>·</span>
                    <span>{task.dueDate}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div
          ref={detailRef}
          className="prod-task-inspector"
          aria-live="polite"
        >
          <div className="prod-task-inspector__head">
            <span className="prod-task-inspector__status">
              {activeTask.status}
            </span>
            <span className="prod-task-inspector__priority">
              <Flag size={12} strokeWidth={1.75} aria-hidden="true" />
              <span>{activeTask.priority} priority</span>
            </span>
          </div>

          <h4 className="prod-task-inspector__title">{activeTask.title}</h4>
          <p className="prod-task-inspector__desc">{activeTask.description}</p>

          <dl className="prod-task-inspector__specs">
            <div className="prod-task-inspector__spec">
              <dt>Assigned member</dt>
              <dd>
                <span className="prod-avatar prod-avatar--sm" aria-hidden="true">
                  {activeTask.assigneeInitials}
                </span>
                <span>
                  {activeTask.assignee} · {activeTask.assigneeRole}
                </span>
              </dd>
            </div>
            <div className="prod-task-inspector__spec">
              <dt>Related project</dt>
              <dd>
                <FolderKanban size={13} strokeWidth={1.75} aria-hidden="true" />
                <span>{activeTask.projectName}</span>
              </dd>
            </div>
            <div className="prod-task-inspector__spec">
              <dt>Schedule</dt>
              <dd>
                <Calendar size={13} strokeWidth={1.75} aria-hidden="true" />
                <span>{activeTask.dueDate}</span>
              </dd>
            </div>
            <div className="prod-task-inspector__spec">
              <dt>Linked resource</dt>
              <dd>
                <FileText size={13} strokeWidth={1.75} aria-hidden="true" />
                <span>{activeTask.linkedFile}</span>
              </dd>
            </div>
          </dl>

          <div className="prod-task-inspector__update">
            <div className="prod-task-inspector__update-head">
              <span>RECENT UPDATE</span>
              <span>{activeTask.updateTime}</span>
            </div>
            <p className="prod-task-inspector__update-text">
              {activeTask.recentUpdate}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
