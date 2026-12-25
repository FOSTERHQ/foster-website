import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  KeyRound,
  Laptop,
  Monitor,
  ShieldCheck,
} from 'lucide-react';
import { animatePanelFade } from '../../../../animations/animationUtils';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { accountSecurityTabs } from '../../securityData';
import type { AccountSecurityTabId } from '../../securityData';
import './AccountSecurityPreview.css';

const TAB_ICONS: Record<AccountSecurityTabId, typeof ShieldCheck> = {
  overview: ShieldCheck,
  sessions: Monitor,
  devices: Laptop,
  activity: Activity,
  verification: KeyRound,
};

export function AccountSecurityPreview() {
  const [activeTabId, setActiveTabId] =
    useState<AccountSecurityTabId>('overview');

  const panelRef = useRef<HTMLDivElement>(null);
  const prevTabRef = useRef<AccountSecurityTabId>(activeTabId);

  const activeTab =
    accountSecurityTabs.find((tab) => tab.id === activeTabId) ??
    accountSecurityTabs[0];

  useEffect(() => {
    if (prevTabRef.current === activeTabId) {
      return;
    }
    prevTabRef.current = activeTabId;
    const panel = panelRef.current;
    if (!panel) return;
    return animatePanelFade(panel);
  }, [activeTabId]);

  const ActiveIcon = TAB_ICONS[activeTab.id];

  return (
    <div className="sec-subblock sec-account">
      <div className="sec-subblock__header">
        <TextMotion as="p" variant="eyebrow" className="sec-subblock__eyebrow">
          Account Protection
        </TextMotion>
        <TextMotion as="h3" variant="heading" className="sec-subblock__title">
          Protect access to what matters.
        </TextMotion>
        <TextMotion
          as="p"
          variant="paragraph"
          delay={0.1}
          className="sec-subblock__desc"
        >
          Planned account safeguards focus on practical everyday awareness—clear
          session summaries, device review, readable sign-in activity, and
          layered credential protection without overwhelming users.
        </TextMotion>
      </div>

      <div className="sec-account-console" data-security-reveal>
        <div
          className="sec-account-console__nav"
          role="tablist"
          aria-label="Planned account protection previews"
        >
          {accountSecurityTabs.map((tab, index) => {
            const Icon = TAB_ICONS[tab.id];
            const isSelected = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                id={`sec-acct-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="sec-account-panel"
                tabIndex={isSelected ? 0 : -1}
                className={`sec-acct-tab ${isSelected ? 'is-selected' : ''}`}
                onClick={() => setActiveTabId(tab.id)}
                onKeyDown={(e) =>
                  handleTabListKeyDown(
                    e,
                    accountSecurityTabs,
                    index,
                    'sec-acct-tab-',
                    setActiveTabId,
                  )
                }
              >
                <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div
          ref={panelRef}
          id="sec-account-panel"
          role="tabpanel"
          aria-labelledby={`sec-acct-tab-${activeTab.id}`}
          className="sec-account-console__body"
        >
          <div className="sec-account-console__head">
            <div className="sec-account-console__title-wrap">
              <span className="sec-account-console__icon" aria-hidden="true">
                <ActiveIcon size={16} strokeWidth={1.75} />
              </span>
              <div>
                <p className="sec-account-console__eyebrow">
                  {activeTab.eyebrow}
                </p>
                <h4 className="sec-account-console__title">
                  {activeTab.title}
                </h4>
              </div>
            </div>
            <span className="sec-pill sec-pill--inverse">
              {activeTab.statusTag}
            </span>
          </div>

          <p className="sec-account-console__desc">{activeTab.description}</p>

          <ul className="sec-account-console__entries">
            {activeTab.entries.map((entry) => (
              <li key={entry.title} className="sec-account-entry">
                <div className="sec-account-entry__copy">
                  <p className="sec-account-entry__title">{entry.title}</p>
                  <p className="sec-account-entry__detail">{entry.detail}</p>
                  <span className="sec-account-entry__meta">{entry.meta}</span>
                </div>
                <span className="sec-pill sec-pill--subtle">
                  {entry.stateLabel}
                </span>
              </li>
            ))}
          </ul>

          <p className="sec-account-console__footnote">{activeTab.footnote}</p>
        </div>
      </div>
    </div>
  );
}
