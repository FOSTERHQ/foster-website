import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  CheckSquare,
  FileText,
  FolderKanban,
  GitMerge,
  Hash,
} from 'lucide-react';
import {
  animatePanelFade,
  animateStaggeredReveal,
} from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { productivityFeaturesData } from '../../featuresPageData';
import type {
  ProductivityViewId,
  TaskFilterStatus,
} from '../../featuresPageData';
import './ProductivityFeatures.css';

const PROD_TABS: ReadonlyArray<{
  id: ProductivityViewId;
  label: string;
  icon: typeof CheckSquare;
}> = [
  { id: 'tasks', label: 'Task Organization', icon: CheckSquare },
  { id: 'projects', label: 'Project Collaboration', icon: FolderKanban },
  { id: 'files', label: 'Shared Files', icon: FileText },
  { id: 'workflows', label: 'Workflow Organization', icon: GitMerge },
];

const TASK_STATUSES: readonly TaskFilterStatus[] = [
  'All',
  'To Do',
  'In Progress',
  'In Review',
];

export function ProductivityFeatures() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [activeView, setActiveView] = useState<ProductivityViewId>('tasks');
  const [taskFilter, setTaskFilter] = useState<TaskFilterStatus>('All');
  const prevViewRef = useRef(activeView);

  const visibleTasks = productivityFeaturesData.tasks.filter(
    (task) => taskFilter === 'All' || task.status === taskFilter,
  );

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
      id="features-productivity"
      className="features-prod"
      aria-labelledby="features-prod-heading"
    >
      <Container className="features-section__inner">
        <div className="features-prod__header-row">
          <div className="features-section__header">
            <SectionHeading
              id="features-prod-heading"
              eyebrow={productivityFeaturesData.eyebrow}
              title={productivityFeaturesData.title}
              description={productivityFeaturesData.description}
            />
          </div>

          <span
            className="features-section__preview-badge features-section__preview-badge--light"
            data-features-reveal
          >
            <span className="features-section__preview-dot" />
            Conceptual Workflow Preview
          </span>
        </div>

        <div className="features-prod__bench" data-features-reveal>
          <div
            className="features-prod__tabs"
            role="tablist"
            aria-label="Productivity capabilities"
          >
            {PROD_TABS.map((tab, index) => {
              const Icon = tab.icon;
              const isSelected = tab.id === activeView;
              return (
                <button
                  key={tab.id}
                  id={`features-prod-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls="features-prod-panel"
                  tabIndex={isSelected ? 0 : -1}
                  className={`features-prod__tab ${
                    isSelected ? 'is-selected' : ''
                  }`}
                  onClick={() => setActiveView(tab.id)}
                  onKeyDown={(e) =>
                    handleTabListKeyDown(
                      e,
                      PROD_TABS,
                      index,
                      'features-prod-tab-',
                      setActiveView,
                    )
                  }
                >
                  <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div
            ref={panelRef}
            id="features-prod-panel"
            role="tabpanel"
            aria-labelledby={`features-prod-tab-${activeView}`}
            className="features-prod__panel"
          >
            {activeView === 'tasks' ? (
              <div className="prod-panel__stack">
                <div className="prod-panel__bar">
                  <p className="prod-panel__caption">
                    Sample tasks connected back to active workspace channels
                  </p>
                  <div
                    className="prod-panel__filters"
                    role="group"
                    aria-label="Filter sample tasks by status"
                  >
                    {TASK_STATUSES.map((status) => (
                      <button
                        key={status}
                        type="button"
                        aria-pressed={taskFilter === status}
                        className={`prod-panel__filter-pill ${
                          taskFilter === status ? 'is-active' : ''
                        }`}
                        onClick={() => setTaskFilter(status)}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                <ul className="prod-panel__task-list">
                  {visibleTasks.map((task) => (
                    <li key={task.id} className="prod-panel__task-row">
                      <div className="prod-panel__task-main">
                        <h3 className="prod-panel__task-title">{task.title}</h3>
                        <p className="prod-panel__task-meta">
                          <span>Assigned to {task.assignee}</span>
                          <span>·</span>
                          <span className="prod-panel__channel">
                            <Hash size={12} strokeWidth={1.75} aria-hidden="true" />
                            {task.sourceChannel.replace('#', '')}
                          </span>
                        </p>
                      </div>
                      <div className="prod-panel__task-tags">
                        <span className="prod-panel__tag">{task.status}</span>
                        <span className="prod-panel__tag prod-panel__tag--subtle">
                          {task.dueLabel}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {activeView === 'projects' ? (
              <div className="prod-panel__cards">
                {productivityFeaturesData.projects.map((project) => (
                  <article key={project.id} className="prod-panel__project-card">
                    <div className="prod-panel__project-top">
                      <span className="prod-panel__tag">{project.stageLabel}</span>
                      <span className="prod-panel__channel">
                        <Hash size={12} strokeWidth={1.75} aria-hidden="true" />
                        {project.channelLink.replace('#', '')}
                      </span>
                    </div>
                    <h3 className="prod-panel__project-name">{project.name}</h3>
                    <p className="prod-panel__project-summary">
                      {project.summary}
                    </p>
                    <p className="prod-panel__project-team">
                      Coordinated by {project.leadTeam}
                    </p>
                  </article>
                ))}
              </div>
            ) : null}

            {activeView === 'files' ? (
              <div className="prod-panel__files">
                {productivityFeaturesData.files.map((file) => (
                  <div key={file.name} className="prod-panel__file-row">
                    <div className="prod-panel__file-info">
                      <span className="prod-panel__file-icon" aria-hidden="true">
                        <FileText size={16} strokeWidth={1.75} />
                      </span>
                      <div>
                        <p className="prod-panel__file-name">{file.name}</p>
                        <p className="prod-panel__file-meta">
                          {file.folder} · Shared in {file.sharedIn}
                        </p>
                      </div>
                    </div>
                    <span className="prod-panel__tag prod-panel__tag--subtle">
                      {file.updated}
                    </span>
                  </div>
                ))}
              </div>
            ) : null}

            {activeView === 'workflows' ? (
              <ol className="prod-panel__workflow">
                {productivityFeaturesData.workflowSteps.map((wf) => (
                  <li key={wf.step} className="prod-panel__workflow-step">
                    <span className="prod-panel__wf-num">{wf.step}</span>
                    <h3 className="prod-panel__wf-title">{wf.title}</h3>
                    <p className="prod-panel__wf-detail">{wf.detail}</p>
                  </li>
                ))}
              </ol>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
