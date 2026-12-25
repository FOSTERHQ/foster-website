import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { privacyPreferencesData } from '../../securityData';
import './PrivacyPreview.css';

export function PrivacyPreview() {
  const [settings, setSettings] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      privacyPreferencesData.map((item) => [item.id, item.defaultEnabled]),
    ),
  );

  const handleToggle = (id: string) => {
    setSettings((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleReset = () => {
    setSettings(
      Object.fromEntries(
        privacyPreferencesData.map((item) => [item.id, item.defaultEnabled]),
      ),
    );
  };

  const enabledCount = Object.values(settings).filter(Boolean).length;

  return (
    <div className="sec-subblock sec-privacy">
      <div className="sec-privacy__grid">
        <div className="sec-privacy__narrative">
          <div className="sec-subblock__header">
            <TextMotion as="p" variant="eyebrow" className="sec-subblock__eyebrow">
              Privacy by Design
            </TextMotion>
            <TextMotion as="h3" variant="heading" className="sec-subblock__title">
              Privacy should never be an afterthought.
            </TextMotion>
            <TextMotion
              as="p"
              variant="paragraph"
              delay={0.1}
              className="sec-subblock__desc"
            >
              Healthy collaboration depends on respecting personal boundaries.
              FOSTER is designed around clear data practices, deliberate
              profile discovery, and direct user control over how conversations
              and alerts reach you.
            </TextMotion>
          </div>

          <ul className="sec-privacy__pillars" data-security-reveal>
            <li>
              <strong>User control over communication:</strong> Screen who can
              reach your primary inbox directly versus via message requests.
            </li>
            <li>
              <strong>Responsible information handling:</strong> Limit visible
              directory details strictly to relevant workspace contexts.
            </li>
            <li>
              <strong>Legible preferences:</strong> Adjust privacy and
              notification detail levels without hunting through buried menus.
            </li>
          </ul>
        </div>

        <div className="sec-privacy-panel" data-security-reveal>
          <div className="sec-privacy-panel__head">
            <div>
              <p className="sec-privacy-panel__eyebrow">
                FOSTER Privacy Preferences
              </p>
              <h4 className="sec-privacy-panel__title">
                Individual Control Preview
              </h4>
            </div>
            <span className="sec-pill sec-pill--subtle">
              Conceptual preview · {enabledCount}/4 enabled
            </span>
          </div>

          <div
            className="sec-privacy-panel__list"
            role="group"
            aria-label="Conceptual privacy preference toggles"
          >
            {privacyPreferencesData.map((item) => {
              const isEnabled = Boolean(settings[item.id]);
              return (
                <div key={item.id} className="sec-pref-row">
                  <div className="sec-pref-row__copy">
                    <span className="sec-pref-row__category">
                      {item.category}
                    </span>
                    <p className="sec-pref-row__title">{item.title}</p>
                    <p className="sec-pref-row__desc">{item.description}</p>
                    <span className="sec-pref-row__state">
                      Active preview mode:{' '}
                      <strong>
                        {isEnabled ? item.enabledLabel : item.disabledLabel}
                      </strong>
                    </span>
                  </div>

                  <button
                    id={`sec-pref-toggle-${item.id}`}
                    type="button"
                    role="switch"
                    aria-checked={isEnabled}
                    aria-label={`${item.category}: ${item.title}`}
                    className={`sec-switch ${isEnabled ? 'is-on' : ''}`}
                    onClick={() => handleToggle(item.id)}
                  >
                    <span className="sec-switch__thumb" aria-hidden="true" />
                    <span className="sr-only">
                      {isEnabled ? 'Enabled' : 'Disabled'}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          <div className="sec-privacy-panel__footer">
            <span>
              Conceptual UI preview only — changes do not affect live account
              privacy settings.
            </span>
            <button
              type="button"
              className="sec-reset-btn"
              onClick={handleReset}
            >
              <RotateCcw size={13} strokeWidth={1.75} aria-hidden="true" />
              <span>Reset defaults</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
