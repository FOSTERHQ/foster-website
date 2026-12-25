import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { prefersReducedMotion } from '../../../../animations/animationUtils';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { connectedWorkflowStages } from '../../productivityData';
import type { WorkflowStageId } from '../../productivityData';
import './WorkflowPreview.css';

const ECOSYSTEM_CONTINUUM = [
  'Communication',
  'Meetings',
  'Collaboration',
  'Productivity',
] as const;

interface StageState {
  id: WorkflowStageId;
  direction: 1 | -1;
}

export function WorkflowPreview() {
  const [stageState, setStageState] = useState<StageState>({
    id: connectedWorkflowStages[0]?.id ?? 'discussion',
    direction: 1,
  });

  const traceRef = useRef<HTMLDivElement>(null);

  const totalCount = connectedWorkflowStages.length;
  const activeIndex = Math.max(
    0,
    connectedWorkflowStages.findIndex((stage) => stage.id === stageState.id),
  );
  const activeStage =
    connectedWorkflowStages[activeIndex] ?? connectedWorkflowStages[0];

  const totalStepsLabel = String(totalCount).padStart(2, '0');
  const spineProgress = totalCount > 1 ? activeIndex / (totalCount - 1) : 1;

  const selectStage = useCallback((nextId: WorkflowStageId) => {
    setStageState((prev) => {
      if (prev.id === nextId) return prev;
      const prevIdx = connectedWorkflowStages.findIndex(
        (stage) => stage.id === prev.id,
      );
      const nextIdx = connectedWorkflowStages.findIndex(
        (stage) => stage.id === nextId,
      );
      return {
        id: nextId,
        direction: nextIdx < prevIdx ? -1 : 1,
      };
    });
  }, []);

  const stepStage = (delta: -1 | 1) => {
    const nextIdx = activeIndex + delta;
    if (nextIdx < 0 || nextIdx >= totalCount) return;
    selectStage(connectedWorkflowStages[nextIdx].id);
  };

  /* Cursor-reactive monochrome spotlight on the obsidian trace card */
  useEffect(() => {
    const traceEl = traceRef.current;
    if (
      !traceEl ||
      prefersReducedMotion() ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    let frameId: number | null = null;
    let clientX = 0;
    let clientY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      clientX = event.clientX;
      clientY = event.clientY;

      if (frameId === null) {
        frameId = window.requestAnimationFrame(() => {
          const rect = traceEl.getBoundingClientRect();
          traceEl.style.setProperty(
            '--trace-cursor-x',
            `${clientX - rect.left}px`,
          );
          traceEl.style.setProperty(
            '--trace-cursor-y',
            `${clientY - rect.top}px`,
          );
          traceEl.style.setProperty('--trace-cursor-active', '1');
          frameId = null;
        });
      }
    };

    const handlePointerLeave = () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
      traceEl.style.setProperty('--trace-cursor-active', '0');
    };

    traceEl.addEventListener('pointermove', handlePointerMove);
    traceEl.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      traceEl.removeEventListener('pointermove', handlePointerMove);
      traceEl.removeEventListener('pointerleave', handlePointerLeave);
      traceEl.style.removeProperty('--trace-cursor-active');
    };
  }, []);

  const activePillarLower = activeStage.pillarLabel.toLowerCase();
  const matchedContinuum =
    ECOSYSTEM_CONTINUUM.find((pillar) =>
      activePillarLower.includes(pillar.toLowerCase()),
    ) ?? 'Productivity';

  return (
    <div className="prod-subblock prod-workflow">
      <div className="prod-subblock__header">
        <TextMotion as="p" variant="eyebrow" className="prod-subblock__eyebrow">
          Connected Workflow
        </TextMotion>
        <TextMotion as="h3" variant="heading" className="prod-subblock__title">
          From conversation to completed work.
        </TextMotion>
        <TextMotion
          as="p"
          variant="paragraph"
          delay={0.1}
          className="prod-subblock__desc"
        >
          Communication, collaboration, meetings, and daily productivity operate
          as one unbroken thread—carrying context automatically from initial
          question to final delivery.
        </TextMotion>
      </div>

      <div className="prod-workflow__grid" data-prod-reveal>
        <div
          className="prod-workflow__spine"
          role="tablist"
          aria-orientation="vertical"
          aria-label="Connected productivity workflow stages"
          style={
            { '--workflow-progress': spineProgress } as React.CSSProperties
          }
        >
          <span className="prod-workflow__spine-rail" aria-hidden="true">
            <span className="prod-workflow__spine-fill" />
          </span>

          {connectedWorkflowStages.map((stage, index) => {
            const isSelected = stage.id === activeStage.id;
            const isPassed = index < activeIndex;

            return (
              <button
                key={stage.id}
                id={`workflow-stage-${stage.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="prod-workflow-panel"
                tabIndex={isSelected ? 0 : -1}
                className={`prod-workflow-step ${isSelected ? 'is-selected' : ''
                  } ${isPassed ? 'is-passed' : ''}`}
                onClick={() => selectStage(stage.id)}
                onKeyDown={(e) =>
                  handleTabListKeyDown(
                    e,
                    connectedWorkflowStages,
                    index,
                    'workflow-stage-',
                    selectStage,
                  )
                }
              >
                <span className="prod-workflow-step__marker" aria-hidden="true">
                  {stage.step}
                </span>
                <span className="prod-workflow-step__body">
                  <span className="prod-workflow-step__pillar">
                    {stage.pillarLabel}
                  </span>
                  <span className="prod-workflow-step__title">
                    {stage.title}
                  </span>
                  <span className="prod-workflow-step__summary">
                    {stage.summary}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div
          ref={traceRef}
          id="prod-workflow-panel"
          role="tabpanel"
          aria-labelledby={`workflow-stage-${activeStage.id}`}
          className="prod-workflow-trace surface-obsidian"
        >
          <div className="prod-workflow-trace__glow" aria-hidden="true" />

          <div className="prod-workflow-trace__header">
            <div className="prod-workflow-trace__progress">
              <span className="prod-workflow-trace__step">
                STAGE {activeStage.step} OF {totalStepsLabel}
              </span>
              <span
                className="prod-workflow-trace__segments"
                aria-hidden="true"
              >
                {connectedWorkflowStages.map((stage, idx) => (
                  <span
                    key={stage.id}
                    className={`prod-workflow-trace__segment ${idx <= activeIndex ? 'is-filled' : ''
                      } ${idx === activeIndex ? 'is-current' : ''}`}
                  />
                ))}
              </span>
            </div>

            <div className="prod-workflow-trace__controls">
              <span className="prod-workflow-trace__pillar">
                {activeStage.pillarLabel}
              </span>
              <div className="prod-workflow-trace__steppers">
                <button
                  type="button"
                  className="prod-workflow-trace__nav-btn"
                  aria-label="Previous workflow stage"
                  disabled={activeIndex === 0}
                  onClick={() => stepStage(-1)}
                >
                  <ChevronLeft size={15} strokeWidth={1.75} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="prod-workflow-trace__nav-btn"
                  aria-label="Next workflow stage"
                  disabled={activeIndex === totalCount - 1}
                  onClick={() => stepStage(1)}
                >
                  <ChevronRight
                    size={15}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>

          <div
            key={activeStage.id}
            className={`prod-workflow-trace__card ${stageState.direction < 0 ? 'is-backward' : 'is-forward'
              }`}
          >
            <p className="prod-workflow-trace__eyebrow">
              {activeStage.artifactEyebrow}
            </p>
            <h4 className="prod-workflow-trace__title">
              {activeStage.artifactTitle}
            </h4>
            <p className="prod-workflow-trace__meta">
              {activeStage.artifactMeta}
            </p>
            <p className="prod-workflow-trace__body">
              {activeStage.artifactBody}
            </p>

            <div className="prod-workflow-trace__refs">
              {activeStage.linkedReferences.map((ref) => (
                <span key={ref} className="prod-workflow-trace__ref">
                  {ref}
                </span>
              ))}
            </div>
          </div>

          <div
            className="prod-workflow-trace__continuum"
            aria-label="Unified FOSTER ecosystem flow"
          >
            {ECOSYSTEM_CONTINUUM.map((pillar, idx) => {
              const isCurrentPillar = pillar === matchedContinuum;
              return (
                <span key={pillar} className="prod-workflow-trace__flow-node">
                  <span
                    className={`prod-workflow-trace__flow-label ${isCurrentPillar ? 'is-active' : ''
                      }`}
                  >
                    {pillar}
                  </span>
                  {idx < ECOSYSTEM_CONTINUUM.length - 1 ? (
                    <ArrowRight
                      size={13}
                      strokeWidth={1.75}
                      className="prod-workflow-trace__flow-arrow"
                      aria-hidden="true"
                    />
                  ) : null}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
