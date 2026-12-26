import { useLayoutEffect, useRef, useState } from 'react';
import { Briefcase, Check, Hash, Users } from 'lucide-react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { businessSolutionsData } from '../../solutionsPageData';
import './BusinessSolutions.css';

type DepartmentFilter = (typeof businessSolutionsData.departments)[number]['id'];

export function BusinessSolutions() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedDept, setSelectedDept] = useState<DepartmentFilter>('all');

  const visibleRows = businessSolutionsData.rows.filter(
    (row) => selectedDept === 'all' || row.workspace === selectedDept || row.workspace === 'all',
  );

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-solutions-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="growing-businesses"
      className="solutions-business surface-subtle"
      aria-labelledby="solutions-business-heading"
    >
      <Container className="solutions-section__inner">
        <div className="solutions-business__grid">
          <div className="solutions-business__narrative">
            <SectionHeading
              id="solutions-business-heading"
              eyebrow={businessSolutionsData.eyebrow}
              title={businessSolutionsData.title}
              description={businessSolutionsData.description}
            />

            <ul className="solutions-business__list" data-solutions-reveal>
              {businessSolutionsData.highlights.map((item) => (
                <li key={item} className="solutions-business__list-item">
                  <Check size={14} strokeWidth={2} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="solutions-business__dashboard surface-obsidian"
            data-solutions-reveal
          >
            <div className="biz-dash__head">
              <div className="biz-dash__title-wrap">
                <Briefcase size={15} strokeWidth={1.75} aria-hidden="true" />
                <div>
                  <p className="biz-dash__title">
                    Organization Workspace Dashboard
                  </p>
                  <p className="biz-dash__subtitle">
                    Conceptual Department & Cross-Team Preview
                  </p>
                </div>
              </div>

              <div
                className="biz-dash__filters"
                role="group"
                aria-label="Filter organization departments"
              >
                {businessSolutionsData.departments.map((dept) => {
                  const isActive = dept.id === selectedDept;
                  return (
                    <button
                      key={dept.id}
                      type="button"
                      aria-pressed={isActive}
                      className={`biz-dash__filter ${
                        isActive ? 'is-active' : ''
                      }`}
                      onClick={() => setSelectedDept(dept.id)}
                    >
                      {dept.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="biz-dash__rows">
              {visibleRows.map((row) => (
                <article key={row.id} className="biz-dash__card">
                  <div className="biz-dash__card-top">
                    <h3 className="biz-dash__card-name">{row.name}</h3>
                    <span className="biz-dash__channel">
                      <Hash size={12} strokeWidth={1.75} aria-hidden="true" />
                      {row.sharedChannel.replace('#', '')}
                    </span>
                  </div>
                  <p className="biz-dash__card-focus">{row.activeFocus}</p>
                  <div className="biz-dash__card-meta">
                    <span className="biz-dash__lead">
                      <Users size={13} strokeWidth={1.75} aria-hidden="true" />
                      <span>{row.lead}</span>
                    </span>
                    <span className="biz-dash__role">{row.roleScope}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
