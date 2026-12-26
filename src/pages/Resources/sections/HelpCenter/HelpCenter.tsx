import { useLayoutEffect, useRef } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  HelpCircle,
  Info,
  LifeBuoy,
  MessageSquare,
  Monitor,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../../../constants/siteConfig';
import { scrollToTarget } from '../../../../utils/scrollUtils';
import { helpCenterData } from '../../resourcesPageData';
import './HelpCenter.css';

const TOPIC_ICONS = [HelpCircle, Info, Monitor, MessageSquare] as const;

export function HelpCenter() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-resources-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="help-center"
      className="help-center"
      aria-labelledby="help-center-heading"
    >
      <Container className="resources-section__inner">
        <div className="resources-section__header">
          <SectionHeading
            id="help-center-heading"
            eyebrow={helpCenterData.eyebrow}
            title={helpCenterData.title}
            description={helpCenterData.description}
          />
        </div>

        <div className="help-center__grid">
          <div className="help-center__cards" data-resources-reveal>
            {helpCenterData.topics.map((topic, idx) => {
              const Icon = TOPIC_ICONS[idx % TOPIC_ICONS.length];
              const isHashAction = topic.path.startsWith('#');

              return (
                <article key={topic.id} className="help-card">
                  <span className="help-card__icon" aria-hidden="true">
                    <Icon size={17} strokeWidth={1.75} />
                  </span>
                  <h3 className="help-card__title">{topic.title}</h3>
                  <p className="help-card__desc">{topic.description}</p>

                  {isHashAction ? (
                    <button
                      type="button"
                      className="help-card__action"
                      onClick={() => scrollToTarget(topic.path.slice(1))}
                    >
                      <span>{topic.actionLabel}</span>
                      <ArrowRight
                        size={14}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </button>
                  ) : (
                    <Link to={topic.path} className="help-card__action">
                      <span>{topic.actionLabel}</span>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </Link>
                  )}
                </article>
              );
            })}
          </div>

          <aside
            className="help-center__support surface-obsidian"
            aria-label="Direct support and team contact information"
            data-resources-reveal
          >
            <div className="help-support__head">
              <LifeBuoy size={18} strokeWidth={1.75} aria-hidden="true" />
              <span>Support & Enquiries</span>
            </div>

            <h3 className="help-support__title">
              Looking for direct guidance from FOSTER?
            </h3>
            <p className="help-support__desc">
              Review common answers in our FAQ section, inspect planned desktop
              status on Download, or reach out via the official Contact page.
            </p>

            <div className="help-support__actions">
              <Button
                to={siteConfig.routes.contact}
                variant="light"
                size="md"
                icon={<ArrowRight size={16} strokeWidth={1.75} />}
                iconPosition="right"
              >
                Open Contact Page
              </Button>
              <Button
                to={siteConfig.routes.download}
                variant="outline"
                size="md"
              >
                View Availability
              </Button>
            </div>

            <p className="help-support__note">{helpCenterData.asideNote}</p>
          </aside>
        </div>
      </Container>
    </section>
  );
}
