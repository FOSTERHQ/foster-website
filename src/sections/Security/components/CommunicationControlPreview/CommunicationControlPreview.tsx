import { useState } from 'react';
import { BellOff, BellRing, Check, Eye, RotateCcw, ShieldAlert } from 'lucide-react';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import {
  communicationTrustPillars,
  sampleIncomingRequest,
} from '../../securityData';
import type { RequestActionState } from '../../securityData';
import './CommunicationControlPreview.css';

const ACTION_OUTCOMES: Record<
  RequestActionState,
  { badge: string; note: string }
> = {
  pending: {
    badge: 'Screened before reply',
    note: 'Message remains separated from your main inbox until you decide how to respond.',
  },
  accepted: {
    badge: 'Preview: Accepted to inbox',
    note: 'Conceptual action: moves conversation into active direct messages with full thread visibility.',
  },
  screened: {
    badge: 'Preview: Kept screened',
    note: 'Conceptual action: sender details remain visible while alerts stay muted out of your main feed.',
  },
  blocked: {
    badge: 'Preview: Report / block option',
    note: 'Conceptual action: demonstrates future recipient controls for blocking or flagging unwanted outreach.',
  },
};

export function CommunicationControlPreview() {
  const [requestState, setRequestState] =
    useState<RequestActionState>('pending');
  const [isMuted, setIsMuted] = useState<boolean>(false);

  const currentOutcome = ACTION_OUTCOMES[requestState];

  const handleReset = () => {
    setRequestState('pending');
    setIsMuted(false);
  };

  return (
    <div className="sec-subblock sec-comm">
      <div className="sec-subblock__header">
        <TextMotion as="p" variant="eyebrow" className="sec-subblock__eyebrow">
          Secure Communication Principles
        </TextMotion>
        <TextMotion as="h3" variant="heading" className="sec-subblock__title">
          Better communication starts with control.
        </TextMotion>
        <TextMotion
          as="p"
          variant="paragraph"
          delay={0.1}
          className="sec-subblock__desc"
        >
          Working alongside FOSTER Communication, trust controls center on
          explicit sender context, recipient-controlled message screening, and
          calm notification preferences rather than unverified technical claims.
        </TextMotion>
      </div>

      <div className="sec-comm__grid" data-security-reveal>
        <div className="sec-request-card">
          <div className="sec-request-card__head">
            <span className="sec-request-card__eyebrow">
              Message Request Preview
            </span>
            <span className="sec-pill sec-pill--inverse">
              {currentOutcome.badge}
            </span>
          </div>

          <div className="sec-request-card__sender">
            <span className="sec-request-card__avatar" aria-hidden="true">
              {sampleIncomingRequest.senderInitials}
            </span>
            <div className="sec-request-card__sender-copy">
              <div className="sec-request-card__sender-top">
                <strong>{sampleIncomingRequest.senderName}</strong>
                <span className="sec-request-card__origin-tag">
                  External sender
                </span>
              </div>
              <p className="sec-request-card__origin">
                {sampleIncomingRequest.senderOrigin}
              </p>
              <p className="sec-request-card__context">
                <Eye size={12} strokeWidth={1.75} aria-hidden="true" />
                <span>{sampleIncomingRequest.sharedContext}</span>
              </p>
            </div>
          </div>

          <blockquote className="sec-request-card__quote">
            {sampleIncomingRequest.messagePreview}
          </blockquote>

          <div
            className="sec-request-card__controls"
            role="group"
            aria-label="Conceptual message request actions"
          >
            <button
              id="sec-req-accept"
              type="button"
              aria-pressed={requestState === 'accepted'}
              className={`sec-action-btn ${
                requestState === 'accepted' ? 'is-active' : ''
              }`}
              onClick={() => setRequestState('accepted')}
            >
              <Check size={14} strokeWidth={2} aria-hidden="true" />
              <span>Accept to inbox</span>
            </button>

            <button
              id="sec-req-screen"
              type="button"
              aria-pressed={requestState === 'screened'}
              className={`sec-action-btn ${
                requestState === 'screened' ? 'is-active' : ''
              }`}
              onClick={() => setRequestState('screened')}
            >
              <span>Keep screened</span>
            </button>

            <button
              id="sec-req-block"
              type="button"
              aria-pressed={requestState === 'blocked'}
              className={`sec-action-btn ${
                requestState === 'blocked' ? 'is-active' : ''
              }`}
              onClick={() => setRequestState('blocked')}
            >
              <ShieldAlert size={14} strokeWidth={1.75} aria-hidden="true" />
              <span>Report / Block option</span>
            </button>

            <button
              id="sec-req-mute"
              type="button"
              aria-pressed={isMuted}
              className={`sec-action-btn ${isMuted ? 'is-active' : ''}`}
              onClick={() => setIsMuted((prev) => !prev)}
            >
              {isMuted ? (
                <BellOff size={14} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <BellRing size={14} strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>{isMuted ? 'Thread muted' : 'Mute alerts'}</span>
            </button>
          </div>

          <div className="sec-request-card__outcome" aria-live="polite">
            <p>{currentOutcome.note}</p>
            <button
              type="button"
              className="sec-reset-btn"
              onClick={handleReset}
            >
              <RotateCcw size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <ul className="sec-comm__pillars">
          {communicationTrustPillars.map((pillar) => (
            <li key={pillar.id} className="sec-comm-pillar">
              <span className="sec-comm-pillar__tag">
                {pillar.connectionNote}
              </span>
              <h4 className="sec-comm-pillar__title">{pillar.title}</h4>
              <p className="sec-comm-pillar__desc">{pillar.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
