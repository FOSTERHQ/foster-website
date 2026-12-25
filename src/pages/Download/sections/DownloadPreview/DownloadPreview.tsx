import { useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  CheckSquare,
  FileText,
  MessageSquare,
  Users,
  Video,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '../../../../components/Container/Container';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { handleTabListKeyDown } from '../../../../hooks/useTabNavigation';
import { initDownloadSectionEffects } from '../../downloadEffects';
import { desktopPreviewAreas } from '../../downloadPageData';
import type { DesktopAreaId } from '../../downloadPageData';
import './DownloadPreview.css';

const DESKTOP_ICONS: Record<DesktopAreaId, typeof MessageSquare> = {
  direct: MessageSquare,
  workspaces: Building2,
  groups: Users,
  meetings: Video,
  projects: CheckSquare,
  files: FileText,
};

export function DownloadPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeDesktopId, setActiveDesktopId] =
    useState<DesktopAreaId>('direct');

  const activeDesktopArea =
    desktopPreviewAreas.find((item) => item.id === activeDesktopId) ??
    desktopPreviewAreas[0];
  const ActiveDesktopIcon = DESKTOP_ICONS[activeDesktopArea.id];

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return initDownloadSectionEffects(root);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="download-preview"
      aria-labelledby="download-preview-heading"
    >
      <Container className="download-section__inner">
        <div className="download-preview__top">
          <SectionHeading
            id="download-preview-heading"
            eyebrow="Desktop Experience Preview"
            title="Inside the planned FOSTER environment."
            description="Inspect the six areas planned for the unified desktop workspace. Everything shown below is a conceptual architecture preview—not a functioning desktop application."
          />
          <span
            className="download-conceptual-pill"
            data-download-reveal="header"
          >
            Conceptual preview · Interface in development
          </span>
        </div>

        <div className="download-desktop-shell" data-download-reveal="single">
          <div className="download-desktop-shell__chrome">
            <div className="download-desktop-shell__brand">
              <Logo
                variant="symbol-white"
                size="sm"
                alt=""
                className="download-desktop-shell__symbol"
              />
              <span>FOSTER Desktop — Conceptual Architecture Preview</span>
            </div>
            <span className="download-desktop-shell__tag">
              Not a live desktop binary
            </span>
          </div>

          <div className="download-desktop-shell__body">
            <div
              className="download-desktop-shell__nav surface-dark"
              role="tablist"
              aria-label="Planned desktop capabilities"
            >
              {desktopPreviewAreas.map((area, index) => {
                const Icon = DESKTOP_ICONS[area.id];
                const isSelected = area.id === activeDesktopId;
                return (
                  <button
                    key={area.id}
                    id={`desktop-area-tab-${area.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="download-desktop-panel"
                    tabIndex={isSelected ? 0 : -1}
                    className={`download-area-tab ${
                      isSelected ? 'is-selected' : ''
                    }`}
                    onClick={() => setActiveDesktopId(area.id)}
                    onKeyDown={(e) =>
                      handleTabListKeyDown(
                        e,
                        desktopPreviewAreas,
                        index,
                        'desktop-area-tab-',
                        setActiveDesktopId,
                      )
                    }
                  >
                    <Icon size={15} strokeWidth={1.75} aria-hidden="true" />
                    <span>{area.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              id="download-desktop-panel"
              role="tabpanel"
              aria-labelledby={`desktop-area-tab-${activeDesktopArea.id}`}
              className="download-desktop-shell__canvas"
            >
              <div
                key={activeDesktopArea.id}
                className="download-desktop-shell__panel-view"
              >
                <div className="download-desktop-shell__canvas-head">
                  <div className="download-desktop-shell__title-wrap">
                    <span
                      className="download-desktop-shell__icon"
                      aria-hidden="true"
                    >
                      <ActiveDesktopIcon size={16} strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="download-desktop-shell__eyebrow">
                        {activeDesktopArea.eyebrow}
                      </p>
                      <h3 className="download-desktop-shell__title">
                        {activeDesktopArea.title}
                      </h3>
                    </div>
                  </div>
                  <Link
                    to={activeDesktopArea.exploreHash}
                    className="download-desktop-shell__jump"
                  >
                    <span>Homepage preview</span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.75}
                      className="download-arrow-diag"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                <p className="download-desktop-shell__desc">
                  {activeDesktopArea.description}
                </p>

                <ul className="download-desktop-shell__items">
                  {activeDesktopArea.sampleItems.map((item) => (
                    <li key={item.label} className="download-desktop-item">
                      <div>
                        <p className="download-desktop-item__name">
                          {item.label}
                        </p>
                        <p className="download-desktop-item__meta">
                          {item.meta}
                        </p>
                      </div>
                      <span className="download-desktop-item__tag">
                        {item.tag}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
