import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { initDownloadSectionEffects } from '../../downloadEffects';
import { downloadFaqs } from '../../downloadPageData';
import './DownloadFaq.css';

export function DownloadFaq() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    downloadFaqs[0].id,
  );

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return initDownloadSectionEffects(root);
  }, []);

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      className="download-faq surface-subtle"
      aria-labelledby="download-faq-heading"
    >
      <Container className="download-section__inner">
        <div className="download-faq__grid">
          <div className="download-faq__header" data-download-reveal="header">
            <SectionHeading
              id="download-faq-heading"
              eyebrow="Questions & Answers"
              title="Honest answers about availability."
              description="Everything currently confirmed regarding FOSTER Desktop platforms, release timing, and organizational direction."
            />
          </div>

          <div className="download-faq__list" data-download-group>
            {downloadFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              const answerId = `download-faq-answer-${faq.id}`;
              const btnId = `download-faq-btn-${faq.id}`;
              return (
                <div
                  key={faq.id}
                  className={`download-faq-item ${isOpen ? 'is-open' : ''}`}
                  data-download-reveal="item"
                >
                  <button
                    id={btnId}
                    type="button"
                    className="download-faq-item__trigger"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => handleToggleFaq(faq.id)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={18}
                      strokeWidth={1.75}
                      className="download-faq-item__chevron"
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={btnId}
                    aria-hidden={!isOpen}
                    className={`download-faq-item__collapse ${
                      isOpen ? 'is-open' : ''
                    }`}
                  >
                    <div className="download-faq-item__answer-inner">
                      <div className="download-faq-item__answer">
                        <p>{faq.answer}</p>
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
