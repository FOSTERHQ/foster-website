import { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight, Monitor } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { siteConfig } from '../../../../constants/siteConfig';
import { initDownloadSectionEffects } from '../../downloadEffects';
import { platformAvailabilityList } from '../../downloadPageData';
import './DownloadPlatforms.css';

export function DownloadPlatforms() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return initDownloadSectionEffects(root);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="download-platforms"
      className="download-platforms surface-subtle"
      aria-labelledby="download-platforms-heading"
    >
      <Container className="download-section__inner">
        <div className="download-section__header">
          <SectionHeading
            id="download-platforms-heading"
            eyebrow="Platform Availability"
            title="Planned desktop availability."
            description="Active download links appear only once an installer build has been completed, verified, and cleared for public distribution."
          />
        </div>

        <div className="download-platforms__grid" data-download-group>
          {platformAvailabilityList.map((platform) => (
            <article
              key={platform.id}
              className={`platform-card ${
                platform.isPrimaryTarget
                  ? 'platform-card--primary surface-obsidian'
                  : ''
              }`}
              data-download-reveal="item"
              data-cursor-surface
            >
              <div className="platform-card__top">
                <Monitor size={20} strokeWidth={1.75} aria-hidden="true" />
                <span
                  className={`platform-card__badge ${
                    platform.isPrimaryTarget ? 'is-primary' : ''
                  }`}
                >
                  {platform.badge}
                </span>
              </div>

              <TextMotion
                as="h3"
                variant="heading"
                delay={0.04}
                className="platform-card__name"
              >
                {platform.name}
              </TextMotion>
              <p className="platform-card__priority">{platform.priorityLabel}</p>
              <TextMotion
                as="p"
                variant="paragraph"
                delay={0.08}
                className="platform-card__summary"
              >
                {platform.summary}
              </TextMotion>
              <TextMotion
                as="p"
                variant="paragraph"
                delay={0.12}
                className="platform-card__detail"
              >
                {platform.statusDetail}
              </TextMotion>

              {platform.isPrimaryTarget ? (
                <div className="platform-card__action">
                  <Link
                    to={siteConfig.routes.contact}
                    className="platform-card__link"
                  >
                    <span>Inquire via Contact page</span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.75}
                      className="download-arrow-diag"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
