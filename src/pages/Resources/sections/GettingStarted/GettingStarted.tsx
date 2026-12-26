import { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { gettingStartedData } from '../../resourcesPageData';
import './GettingStarted.css';

export function GettingStarted() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-resources-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="getting-started"
      className="getting-started"
      aria-labelledby="getting-started-heading"
    >
      <Container className="resources-section__inner">
        <div className="getting-started__grid">
          <div className="getting-started__aside">
            <SectionHeading
              id="getting-started-heading"
              eyebrow={gettingStartedData.eyebrow}
              title={gettingStartedData.title}
              description={gettingStartedData.description}
            />
          </div>

          <ol className="getting-started__list" data-resources-reveal>
            {gettingStartedData.entries.map((entry) => {
              const statusClass =
                entry.status === 'Coming soon'
                  ? 'resource-status resource-status--soon'
                  : 'resource-status resource-status--overview';

              return (
                <li key={entry.id} className="getting-started__row">
                  <div className="getting-started__row-head">
                    <div className="getting-started__title-group">
                      <span className="getting-started__index">
                        {entry.index}
                      </span>
                      <h3 className="getting-started__title">{entry.title}</h3>
                    </div>
                    <span className={statusClass}>{entry.status}</span>
                  </div>

                  <p className="getting-started__desc">{entry.description}</p>

                  <Link to={entry.path} className="getting-started__link">
                    <span>{entry.linkLabel}</span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
