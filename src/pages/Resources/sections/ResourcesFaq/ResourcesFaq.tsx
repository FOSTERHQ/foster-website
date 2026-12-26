import { useLayoutEffect, useRef } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { resourcesFaqs } from '../../resourcesPageData';
import './ResourcesFaq.css';

export interface ResourcesFaqProps {
  openFaqId: string | null;
  onToggleFaq: (id: string) => void;
}

export function ResourcesFaq({ openFaqId, onToggleFaq }: ResourcesFaqProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-resources-reveal]', root);
  }, []);

  const handleFaqKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const count = resourcesFaqs.length;
    let nextIndex = -1;

    if (event.key === 'ArrowDown') {
      nextIndex = (index + 1) % count;
    } else if (event.key === 'ArrowUp') {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex >= 0) {
      event.preventDefault();
      const targetId = `resources-faq-btn-${resourcesFaqs[nextIndex].id}`;
      document.getElementById(targetId)?.focus();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="resources-faq"
      className="resources-faq surface-subtle"
      aria-labelledby="resources-faq-heading"
    >
      <Container className="resources-section__inner">
        <div className="resources-faq__grid">
          <div className="resources-faq__aside">
            <SectionHeading
              id="resources-faq-heading"
              eyebrow="Frequently Asked Questions"
              title="Direct answers about FOSTER."
              description="Everything clear and verified regarding what FOSTER is building, who it serves, and current desktop availability."
            />
          </div>

          <div className="resources-faq__list" data-resources-reveal>
            {resourcesFaqs.map((faq, index) => {
              const isOpen = openFaqId === faq.id;
              const btnId = `resources-faq-btn-${faq.id}`;
              const panelId = `resources-faq-panel-${faq.id}`;

              return (
                <div
                  key={faq.id}
                  id={faq.id}
                  className={`resources-faq-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    id={btnId}
                    type="button"
                    className="resources-faq-item__trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => onToggleFaq(faq.id)}
                    onKeyDown={(e) => handleFaqKeyDown(e, index)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={18}
                      strokeWidth={1.75}
                      className="resources-faq-item__chevron"
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    aria-hidden={!isOpen}
                    className={`resources-faq-item__collapse ${
                      isOpen ? 'is-open' : ''
                    }`}
                  >
                    <div className="resources-faq-item__inner">
                      <div className="resources-faq-item__body">
                        <p>{faq.answer}</p>
                        <Link
                          to={faq.relatedPath}
                          tabIndex={isOpen ? undefined : -1}
                          className="resources-faq-item__link"
                        >
                          <span>{faq.relatedLabel}</span>
                          <ArrowUpRight
                            size={14}
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
