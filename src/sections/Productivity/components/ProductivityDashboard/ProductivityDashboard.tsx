import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Bell,
  CalendarClock,
  Check,
  CheckSquare,
  FileText,
  FolderKanban,
  LayoutGrid,
  Search,
} from 'lucide-react';
import { animatePanelFade } from '../../../../animations/animationUtils';
import { Logo } from '../../../../components/Logo/Logo';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import {
  dashboardNavItems,
  initialNotifications,
  productivityProjects,
  productivityTasks,
  sharedFiles,
  studioActivityLedger,
  studioProductivityWorkspace,
  upcomingDeadlines,
} from '../../productivityData';
import type {
  DashboardNavId,
  StudioProductivityProjectId,
} from '../../productivityData';
import './ProductivityDashboard.css';

const NAV_ICONS: Record<DashboardNavId, typeof LayoutGrid> = {
  overview: LayoutGrid,
  tasks: CheckSquare,
  projects: FolderKanban,
  files: FileText,
  activity: Activity,
  notifications: Bell,
};

export interface ProductivityDashboardProps {
  selectedProjectId: StudioProductivityProjectId;
  onSelectProject: (projectId: StudioProductivityProjectId) => void;
  readIds: ReadonlySet<string>;
  onToggleNotificationRead: (id: string) => void;
}

export function ProductivityDashboard({
  selectedProjectId,
  onSelectProject,
  readIds,
  onToggleNotificationRead,
}: ProductivityDashboardProps) {
  const [activeNav, setActiveNav] = useState<DashboardNavId>('overview');
  const [selectedTaskId, setSelectedTaskId] = useState<string>(
    productivityTasks[0].id,
  );

  const panelRef = useRef<HTMLDivElement>(null);
  const prevNavRef = useRef<DashboardNavId>(activeNav);

  useEffect(() => {
    if (prevNavRef.current === activeNav) {
      return;
    }
    prevNavRef.current = activeNav;
    const panel = panelRef.current;
    if (!panel) return;
    return animatePanelFade(panel);
  }, [activeNav]);

  const unreadCount = initialNotifications.filter(
    (item) => !readIds.has(item.id),
  ).length;

  const taskTotals = productivityProjects.reduce(
    (acc, project) => ({
      toDo: acc.toDo + project.taskSummary.toDo,
      inProgress: acc.inProgress + project.taskSummary.inProgress,
      inReview: acc.inReview + project.taskSummary.inReview,
      completed: acc.completed + project.taskSummary.completed,
    }),
    { toDo: 0, inProgress: 0, inReview: 0, completed: 0 },
  );

  const handleOpenProject = (projectId: StudioProductivityProjectId) => {
    onSelectProject(projectId);
    setActiveNav('projects');
  };

  return (
    <div className="prod-dash" data-prod-reveal>
      <div className="prod-dash__chrome">
        <div className="prod-dash__chrome-brand">
          <Logo
            variant="symbol-white"
            size="sm"
            alt=""
            className="prod-dash__chrome-symbol"
          />
          <span className="prod-dash__chrome-name">
            FOSTER Desktop — {studioProductivityWorkspace.name} · Productivity
          </span>
        </div>

        <div className="prod-dash__search" aria-hidden="true">
          <Search size={13} strokeWidth={1.75} />
          <span>Search tasks, projects, shared files, or activity</span>
        </div>

        <span className="prod-dash__chrome-tag">
          Conceptual workspace preview
        </span>
      </div>

      <div className="prod-dash__shell">
        <aside className="prod-sidebar" aria-label="Productivity navigation">
          <div className="prod-sidebar__identity">
            <span className="prod-sidebar__monogram" aria-hidden="true">
              {studioProductivityWorkspace.initials}
            </span>
            <div className="prod-sidebar__identity-text">
              <span className="prod-sidebar__org">
                {studioProductivityWorkspace.name}
              </span>
              <span className="prod-sidebar__sub">
                {studioProductivityWorkspace.descriptor}
              </span>
            </div>
          </div>

          <div
            className="prod-sidebar__nav"
            role="tablist"
            aria-label="Productivity dashboard views"
          >
            {dashboardNavItems.map((item, index) => {
              const Icon = NAV_ICONS[item.id];
              const isSelected = item.id === activeNav;
              const badgeCount =
                item.id === 'notifications'
                  ? unreadCount > 0
                    ? String(unreadCount)
                    : undefined
                  : item.count;

              return (
                <button
                  key={item.id}
                  id={`prod-dash-nav-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="prod-dashboard-panel"
                  tabIndex={isSelected ? 0 : -1}
                  className={`prod-sidebar__item ${
                    isSelected ? 'is-selected' : ''
                  }`}
                  onClick={() => setActiveNav(item.id)}
                  onKeyDown={(e) =>
                    handleTabListKeyDown(
                      e,
                      dashboardNavItems,
                      index,
                      'prod-dash-nav-',
                      setActiveNav,
                    )
                  }
                >
                  <span className="prod-sidebar__item-left">
                    <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>{item.label}</span>
                  </span>
                  {badgeCount ? (
                    <span className="prod-sidebar__count">{badgeCount}</span>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="prod-sidebar__footer">
            <span className="prod-sidebar__dot" aria-hidden="true" />
            <span>Synced across {studioProductivityWorkspace.name}</span>
          </div>
        </aside>

        <div
          ref={panelRef}
          id="prod-dashboard-panel"
          role="tabpanel"
          aria-labelledby={`prod-dash-nav-${activeNav}`}
          className="prod-dash__canvas"
        >
          {activeNav === 'overview' ? (
            <div className="prod-dash-view">
              <div className="prod-dash-view__head">
                <div>
                  <p className="prod-dash-view__eyebrow">
                    Workspace Overview · {studioProductivityWorkspace.name}
                  </p>
                  <h3 className="prod-dash-view__title">
                    {studioProductivityWorkspace.welcomeTitle}
                  </h3>
                  <p className="prod-dash-view__desc">
                    {studioProductivityWorkspace.welcomeSubtitle}
                  </p>
                </div>
                <span className="prod-status-pill">
                  Illustrative studio view
                </span>
              </div>

              <div
                className="prod-summary-strip"
                aria-label="Illustrative task summary counts"
              >
                <div className="prod-summary-cell">
                  <span className="prod-summary-cell__label">To Do</span>
                  <strong className="prod-summary-cell__value">
                    {taskTotals.toDo}
                  </strong>
                </div>
                <div className="prod-summary-cell">
                  <span className="prod-summary-cell__label">In Progress</span>
                  <strong className="prod-summary-cell__value">
                    {taskTotals.inProgress}
                  </strong>
                </div>
                <div className="prod-summary-cell">
                  <span className="prod-summary-cell__label">In Review</span>
                  <strong className="prod-summary-cell__value">
                    {taskTotals.inReview}
                  </strong>
                </div>
                <div className="prod-summary-cell prod-summary-cell--done">
                  <span className="prod-summary-cell__label">Completed</span>
                  <strong className="prod-summary-cell__value">
                    {taskTotals.completed}
                  </strong>
                </div>
              </div>

              <div className="prod-overview-grid">
                <div className="prod-panel-card">
                  <div className="prod-panel-card__head">
                    <span className="prod-panel-card__label">
                      Active Projects
                    </span>
                    <button
                      type="button"
                      className="prod-inline-action"
                      onClick={() => setActiveNav('projects')}
                    >
                      <span>View all</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="prod-dash-rows">
                    {productivityProjects.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        className={`prod-dash-row ${
                          project.id === selectedProjectId ? 'is-active' : ''
                        }`}
                        onClick={() => handleOpenProject(project.id)}
                      >
                        <div className="prod-dash-row__main">
                          <span className="prod-dash-row__name">
                            {project.title}
                          </span>
                          <span className="prod-dash-row__sub">
                            {project.team} · {project.nextDeadline}
                          </span>
                        </div>
                        <span className="prod-status-pill">
                          {project.progressPercent}% sample
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="prod-panel-card">
                  <div className="prod-panel-card__head">
                    <span className="prod-panel-card__label">
                      Upcoming Deadlines
                    </span>
                    <button
                      type="button"
                      className="prod-inline-action"
                      onClick={() => setActiveNav('tasks')}
                    >
                      <span>My Tasks</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </button>
                  </div>

                  <ul className="prod-deadlines-list">
                    {upcomingDeadlines.map((item) => (
                      <li key={item.id} className="prod-deadline-item">
                        <CalendarClock
                          size={14}
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <div className="prod-deadline-item__copy">
                          <span className="prod-deadline-item__task">
                            {item.task}
                          </span>
                          <span className="prod-deadline-item__meta">
                            {item.project} · {item.owner}
                          </span>
                        </div>
                        <span className="prod-deadline-item__date">
                          {item.due}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="prod-overview-grid">
                <div className="prod-panel-card">
                  <div className="prod-panel-card__head">
                    <span className="prod-panel-card__label">
                      Recent Activity
                    </span>
                    <button
                      type="button"
                      className="prod-inline-action"
                      onClick={() => setActiveNav('activity')}
                    >
                      <span>Full ledger</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </button>
                  </div>

                  <ul className="prod-compact-feed">
                    {studioActivityLedger.slice(0, 3).map((entry) => (
                      <li key={entry.id} className="prod-compact-feed__item">
                        <span className="prod-avatar" aria-hidden="true">
                          {entry.initials}
                        </span>
                        <div className="prod-compact-feed__body">
                          <p className="prod-compact-feed__title">
                            <strong>{entry.actor}</strong> · {entry.action}
                          </p>
                          <p className="prod-compact-feed__meta">
                            {entry.project} · {entry.time}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="prod-panel-card">
                  <div className="prod-panel-card__head">
                    <span className="prod-panel-card__label">
                      Important Notifications
                    </span>
                    <span className="prod-panel-card__meta">
                      {unreadCount} unread
                    </span>
                  </div>

                  <ul className="prod-compact-feed">
                    {initialNotifications.slice(0, 3).map((notif) => {
                      const isRead = readIds.has(notif.id);
                      return (
                        <li
                          key={notif.id}
                          className={`prod-compact-notif ${
                            isRead ? 'is-read' : ''
                          }`}
                        >
                          <div className="prod-compact-notif__copy">
                            <p className="prod-compact-notif__msg">
                              {notif.message}
                            </p>
                            <p className="prod-compact-notif__meta">
                              {notif.category} · {notif.timestamp}
                            </p>
                          </div>
                          <button
                            type="button"
                            className="prod-mini-toggle"
                            aria-label={
                              isRead
                                ? `Mark "${notif.message}" unread`
                                : `Mark "${notif.message}" as read`
                            }
                            onClick={() => onToggleNotificationRead(notif.id)}
                          >
                            {isRead ? 'Unread' : 'Read'}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          ) : null}

          {activeNav === 'tasks' ? (
            <div className="prod-dash-view">
              <div className="prod-dash-view__head">
                <div>
                  <p className="prod-dash-view__eyebrow">My Tasks · Personal Queue</p>
                  <h3 className="prod-dash-view__title">
                    Assigned deliverables &amp; status
                  </h3>
                </div>
                <span className="prod-status-pill">
                  {productivityTasks.length} tasks tracked
                </span>
              </div>

              <div className="prod-dash-rows">
                {productivityTasks.map((task) => {
                  const isSelected = task.id === selectedTaskId;
                  const isCompleted = task.status === 'Completed';
                  return (
                    <button
                      key={task.id}
                      type="button"
                      className={`prod-dash-row ${
                        isSelected ? 'is-active' : ''
                      }`}
                      onClick={() => setSelectedTaskId(task.id)}
                    >
                      <span
                        className={`prod-check-box ${
                          isCompleted ? 'is-completed' : ''
                        }`}
                        aria-hidden="true"
                      >
                        {isCompleted ? <Check size={12} strokeWidth={2.5} /> : null}
                      </span>
                      <div className="prod-dash-row__main">
                        <span className="prod-dash-row__name">
                          {task.title}
                        </span>
                        <span className="prod-dash-row__sub">
                          {task.projectName} · {task.assignee} · {task.dueDate}
                        </span>
                      </div>
                      <span
                        className={`prod-status-pill ${
                          isCompleted ? 'is-dark' : ''
                        }`}
                      >
                        {task.status}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          {activeNav === 'projects' ? (
            <div className="prod-dash-view">
              <div className="prod-dash-view__head">
                <div>
                  <p className="prod-dash-view__eyebrow">
                    Projects · {studioProductivityWorkspace.name}
                  </p>
                  <h3 className="prod-dash-view__title">
                    Active workspace initiatives
                  </h3>
                </div>
                <span className="prod-status-pill">Illustrative progress</span>
              </div>

              <div className="prod-dash-rows">
                {productivityProjects.map((project) => {
                  const isSelected = project.id === selectedProjectId;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      className={`prod-dash-row prod-dash-row--project ${
                        isSelected ? 'is-active' : ''
                      }`}
                      onClick={() => onSelectProject(project.id)}
                    >
                      <div className="prod-dash-row__main">
                        <span className="prod-dash-row__name">
                          {project.title}
                        </span>
                        <span className="prod-dash-row__sub">
                          {project.team} · {project.channel} ·{' '}
                          {project.nextDeadline}
                        </span>
                        <div
                          className="prod-mini-bar"
                          aria-hidden="true"
                        >
                          <span
                            className="prod-mini-bar__fill"
                            style={{ width: `${project.progressPercent}%` }}
                          />
                        </div>
                      </div>
                      <span className="prod-status-pill">
                        {project.progressPercent}% sample
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          {activeNav === 'files' ? (
            <div className="prod-dash-view">
              <div className="prod-dash-view__head">
                <div>
                  <p className="prod-dash-view__eyebrow">
                    Files · Organized by Folder
                  </p>
                  <h3 className="prod-dash-view__title">
                    Shared workspace documents
                  </h3>
                </div>
                <span className="prod-status-pill">
                  {sharedFiles.length} shared files
                </span>
              </div>

              <div className="prod-dash-rows">
                {sharedFiles.slice(0, 4).map((file) => (
                  <div key={file.id} className="prod-dash-row prod-dash-row--static">
                    <FileText size={16} strokeWidth={1.75} aria-hidden="true" />
                    <div className="prod-dash-row__main">
                      <span className="prod-dash-row__name">{file.name}</span>
                      <span className="prod-dash-row__sub">
                        {file.folderName} · {file.projectName} · {file.owner}
                      </span>
                    </div>
                    <span className="prod-status-pill">{file.size}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {activeNav === 'activity' ? (
            <div className="prod-dash-view">
              <div className="prod-dash-view__head">
                <div>
                  <p className="prod-dash-view__eyebrow">
                    Activity · Chronological Stream
                  </p>
                  <h3 className="prod-dash-view__title">
                    Across Northstar Studio
                  </h3>
                </div>
                <span className="prod-status-pill">Connected updates</span>
              </div>

              <ul className="prod-compact-feed">
                {studioActivityLedger.map((entry) => (
                  <li key={entry.id} className="prod-compact-feed__item prod-compact-feed__item--bordered">
                    <span className="prod-avatar" aria-hidden="true">
                      {entry.initials}
                    </span>
                    <div className="prod-compact-feed__body">
                      <p className="prod-compact-feed__title">
                        <strong>{entry.actor}</strong> — {entry.action}
                      </p>
                      <p className="prod-compact-feed__meta">
                        {entry.project} · {entry.time}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {activeNav === 'notifications' ? (
            <div className="prod-dash-view">
              <div className="prod-dash-view__head">
                <div>
                  <p className="prod-dash-view__eyebrow">Notifications · Inbox</p>
                  <h3 className="prod-dash-view__title">
                    Focused studio alerts
                  </h3>
                </div>
                <span className="prod-status-pill">{unreadCount} unread</span>
              </div>

              <div className="prod-dash-rows">
                {initialNotifications.map((notif) => {
                  const isRead = readIds.has(notif.id);
                  return (
                    <div
                      key={notif.id}
                      className={`prod-dash-row prod-dash-row--static ${
                        isRead ? 'is-read' : ''
                      }`}
                    >
                      <div className="prod-dash-row__main">
                        <span className="prod-dash-row__name">
                          {notif.message}
                        </span>
                        <span className="prod-dash-row__sub">
                          {notif.category} · {notif.context} · {notif.timestamp}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="prod-mini-toggle"
                        aria-label={
                          isRead
                            ? `Mark "${notif.message}" unread`
                            : `Mark "${notif.message}" as read`
                        }
                        onClick={() => onToggleNotificationRead(notif.id)}
                      >
                        {isRead ? 'Mark unread' : 'Mark read'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
