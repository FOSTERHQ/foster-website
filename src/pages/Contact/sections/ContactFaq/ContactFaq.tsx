import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { contactFaqs } from '../../contactPageData';
import './ContactFaq.css';

export function ContactFaq() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(contactFaqs[0].id);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-contact-reveal]', root);
  }, []);

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      className="contact-faq surface-subtle"
      aria-labelledby="contact-faq-heading"
    >
      <Container className="contact-section__inner">
        <div className="contact-faq__grid">
          <div className="contact-faq__header" data-contact-reveal>
            <SectionHeading
              id="contact-faq-heading"
              eyebrow="Common Questions"
              title="Helpful answers upfront."
              description="Quick clarification on how FOSTER handles product information, organizations, feedback, and availability today."
            />
          </div>

          <div className="contact-faq__list" data-contact-reveal>
            {contactFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              const answerId = `contact-faq-answer-${faq.id}`;
              return (
                <div
                  key={faq.id}
                  className={`contact-faq-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    id={`contact-faq-btn-${faq.id}`}
                    type="button"
                    className="contact-faq-item__trigger"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => handleToggleFaq(faq.id)}
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={18}
                      strokeWidth={1.75}
                      className="contact-faq-item__chevron"
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen ? (
                    <div
                      id={answerId}
                      role="region"
                      aria-labelledby={`contact-faq-btn-${faq.id}`}
                      className="contact-faq-item__answer"
                    >
                      <p>{faq.answer}</p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
