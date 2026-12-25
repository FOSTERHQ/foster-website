import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { animatePanelFade } from '../../../../animations/animationUtils';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { connectedWorkflowStages } from '../../productivityData';
import type { WorkflowStageId } from '../../productivityData';
import './WorkflowPreview.css';

export function WorkflowPreview() {
  const [activeStageId, setActiveStageId] =
    useState<WorkflowStageId>('discussion');

  const traceRef = useRef<HTMLDivElement>(null);
  const prevStageRef = useRef<WorkflowStageId>(activeStageId);

  const activeStage =
    connectedWorkflowStages.find((stage) => stage.id === activeStageId) ??
    connectedWorkflowStages[0];

  useEffect(() => {
    if (prevStageRef.current === activeStageId) {
      return;
    }
    prevStageRef.current = activeStageId;
    const trace = traceRef.current;
    if (!trace) return;
    return animatePanelFade(trace);
  }, [activeStageId]);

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
          aria-label="Connected productivity workflow stages"
        >
          {connectedWorkflowStages.map((stage, index) => {
            const isSelected = stage.id === activeStageId;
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
                  }`}
                onClick={() => setActiveStageId(stage.id)}
                onKeyDown={(e) =>
                  handleTabListKeyDown(
                    e,
                    connectedWorkflowStages,
                    index,
                    'workflow-stage-',
                    setActiveStageId,
                  )
                }
              >
                <span className="prod-workflow-step__marker" aria-hidden="true">
                  {stage.step}
                </span>
                <div className="prod-workflow-step__body">
                  <span className="prod-workflow-step__pillar">
                    {stage.pillarLabel}
                  </span>
                  <span className="prod-workflow-step__title">
                    {stage.title}
                  </span>
                  <span className="prod-workflow-step__summary">
                    {stage.summary}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div
          ref={traceRef}
          id="prod-workflow-panel"
          role="tabpanel"
          aria-labelledby={`workflow-stage-${activeStage.id}`}
          className="prod-workflow-trace"
        >
          <div className="prod-workflow-trace__header">
            <span className="prod-workflow-trace__step">
              STAGE {activeStage.step} OF 05
            </span>
            <span className="prod-workflow-trace__pillar">
              {activeStage.pillarLabel}
            </span>
          </div>

          <div className="prod-workflow-trace__card">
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
            <span>Communication</span>
            <ArrowRight size={13} aria-hidden="true" />
            <span>Meetings</span>
            <ArrowRight size={13} aria-hidden="true" />
            <span>Collaboration</span>
            <ArrowRight size={13} aria-hidden="true" />
            <strong>Productivity</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
