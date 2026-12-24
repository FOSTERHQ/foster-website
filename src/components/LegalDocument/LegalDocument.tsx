import { ArrowLeft, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../constants/siteConfig';
import { relatedLegalPages } from '../../data/legalData';
import type { LegalDocumentData } from '../../data/legalData';
import { Container } from '../Container/Container';
import { SectionHeading } from '../SectionHeading/SectionHeading';
import './LegalDocument.css';

export interface LegalDocumentProps {
  document: LegalDocumentData;
}

export function LegalDocument({ document: doc }: LegalDocumentProps) {
  return (
    <article className="legal-page" aria-labelledby="legal-doc-heading">
      <section className="legal-hero">
        <Container className="legal-hero__inner">
          <div className="legal-hero__top">
            <Link to={siteConfig.routes.home} className="legal-back-link">
              <ArrowLeft size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Return to FOSTER Home</span>
            </Link>
            <div className="legal-hero__meta">
              <span>Last updated: {doc.lastUpdated}</span>
              <span aria-hidden="true">·</span>
              <span>Initial draft</span>
            </div>
          </div>

          <SectionHeading
            id="legal-doc-heading"
            eyebrow={doc.eyebrow}
            headingAs="h1"
            title={doc.title}
            description={doc.intro}
          />
        </Container>
      </section>

      <section className="legal-body">
        <Container className="legal-body__inner">
          <div className="legal-layout">
            <aside className="legal-sidebar" aria-label="Document navigation">
              <div className="legal-toc">
                <p className="legal-sidebar__heading">Table of Contents</p>
                <nav aria-label={`${doc.title} sections`}>
                  <ol className="legal-toc__list">
                    {doc.sections.map((section) => (
                      <li key={section.id}>
                        <a href={`#${section.id}`} className="legal-toc__link">
                          <span className="legal-toc__num">
                            {section.number}
                          </span>
                          <span>{section.title}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>

              <div className="legal-related">
                <p className="legal-sidebar__heading">Related Policies</p>
                <nav aria-label="Related legal documents">
                  <ul className="legal-related__list">
                    {relatedLegalPages.map((page) => {
                      const isCurrent = page.path === doc.route;
                      return (
                        <li key={page.path}>
                          <Link
                            to={page.path}
                            aria-current={isCurrent ? 'page' : undefined}
                            className={`legal-related__link ${
                              isCurrent ? 'is-current' : ''
                            }`}
                          >
                            {page.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>
            </aside>

            <div className="legal-content">
              <div className="legal-draft-banner" role="note">
                <div className="legal-draft-banner__head">
                  <Info size={16} strokeWidth={1.75} aria-hidden="true" />
                  <strong>Draft Notice &amp; Verification Scope</strong>
                </div>
                <p>{doc.draftNotice}</p>
              </div>

              <div className="legal-sections">
                {doc.sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="legal-section"
                    aria-labelledby={`${section.id}-title`}
                  >
                    <h2
                      id={`${section.id}-title`}
                      className="legal-section__title"
                    >
                      <span className="legal-section__num">
                        {section.number}.
                      </span>{' '}
                      {section.title}
                    </h2>

                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="legal-section__para">
                        {paragraph}
                      </p>
                    ))}

                    {section.bullets ? (
                      <ul className="legal-section__bullets">
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                ))}
              </div>

              <div className="legal-content__footer">
                <Link to={siteConfig.routes.home} className="legal-back-link">
                  <ArrowLeft size={15} strokeWidth={1.75} aria-hidden="true" />
                  <span>Back to FOSTER Homepage</span>
                </Link>
                <Link to={siteConfig.routes.contact} className="legal-footer-contact">
                  View Contact Page Status
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </article>
  );
}
