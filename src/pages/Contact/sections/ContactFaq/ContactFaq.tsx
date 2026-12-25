import { useLayoutEffect, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent as ReactKeyboardEvent } from 'react';
import { prefersReducedMotion } from '../../../../animations/animationUtils';
import { gsap } from '../../../../animations/gsapConfig';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { contactFaqs } from '../../contactPageData';
import './ContactFaq.css';

function formatIndex(index: number): string {
  return String(index + 1).padStart(2, '0');
}

export function ContactFaq() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [openIds, setOpenIds] = useState<string[]>(() =>
    contactFaqs[0]?.id ? [contactFaqs[0].id] : [],
  );

  const allExpanded =
    contactFaqs.length > 0 && openIds.length === contactFaqs.length;

  /* Coordinated entrance for header & individual FAQ rows */
  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-faq-reveal="header"]', {
        opacity: 0,
        y: 16,
        duration: 0.48,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: root,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('[data-faq-reveal="item"]', {
        opacity: 0,
        y: 16,
        duration: 0.46,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '[data-faq-list]',
          start: 'top 84%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  /* Cursor-reactive monochrome spotlight on FAQ items (fine pointer only) */
  useEffect(() => {
    const root = sectionRef.current;
    if (
      !root ||
      prefersReducedMotion() ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    const items = Array.from(
      root.querySelectorAll<HTMLElement>('[data-faq-card]'),
    );
    const cleanups: Array<() => void> = [];

    items.forEach((item) => {
      let frameId: number | null = null;
      let pointerX = 0;
      let pointerY = 0;

      const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        const rect = item.getBoundingClientRect();
        pointerX = event.clientX - rect.left;
        pointerY = event.clientY - rect.top;

        if (frameId === null) {
          frameId = window.requestAnimationFrame(() => {
            item.style.setProperty('--faq-cursor-x', `${pointerX}px`);
            item.style.setProperty('--faq-cursor-y', `${pointerY}px`);
            item.style.setProperty('--faq-cursor-active', '1');
            frameId = null;
          });
        }
      };

      const handlePointerLeave = () => {
        item.style.setProperty('--faq-cursor-active', '0');
      };

      item.addEventListener('pointermove', handlePointerMove);
      item.addEventListener('pointerleave', handlePointerLeave);

      cleanups.push(() => {
        if (frameId !== null) {
          window.cancelAnimationFrame(frameId);
        }
        item.removeEventListener('pointermove', handlePointerMove);
        item.removeEventListener('pointerleave', handlePointerLeave);
        item.style.removeProperty('--faq-cursor-active');
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const handleToggleFaq = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleAll = () => {
    if (allExpanded) {
      setOpenIds([]);
    } else {
      setOpenIds(contactFaqs.map((faq) => faq.id));
    }
  };

  const handleTriggerKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const total = contactFaqs.length;
    if (total <= 1) return;

    let nextIndex: number | null = null;

    if (event.key === 'ArrowDown') {
      nextIndex = (index + 1) % total;
    } else if (event.key === 'ArrowUp') {
      nextIndex = (index - 1 + total) % total;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = total - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      triggerRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      ref={sectionRef}
      className="contact-faq surface-subtle"
      aria-labelledby="contact-faq-heading"
    >
      <Container className="contact-section__inner">
        <div className="contact-faq__grid">
          <div className="contact-faq__header" data-faq-reveal="header">
            <SectionHeading
              id="contact-faq-heading"
              eyebrow="Common Questions"
              title="Helpful answers upfront."
              description="Quick clarification on how FOSTER handles product information, organizations, feedback, and availability today."
            />

            {contactFaqs.length > 1 ? (
              <div className="contact-faq__controls">
                <span className="contact-faq__count">
                  {formatIndex(contactFaqs.length - 1)} topics
                </span>
                <button
                  type="button"
                  className="contact-faq__toggle-all"
                  onClick={handleToggleAll}
                  aria-pressed={allExpanded}
                >
                  {allExpanded ? 'Collapse all' : 'Expand all'}
                </button>
              </div>
            ) : null}
          </div>

          <div className="contact-faq__list" data-faq-list>
            {contactFaqs.map((faq, index) => {
              const isOpen = openIds.includes(faq.id);
              const answerId = `contact-faq-answer-${faq.id}`;
              const btnId = `contact-faq-btn-${faq.id}`;

              return (
                <div
                  key={faq.id}
                  className={`contact-faq-item ${isOpen ? 'is-open' : ''}`}
                  data-faq-card
                  data-faq-reveal="item"
                >
                  <h3 className="contact-faq-item__heading">
                    <button
                      ref={(node) => {
                        triggerRefs.current[index] = node;
                      }}
                      id={btnId}
                      type="button"
                      className="contact-faq-item__trigger"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => handleToggleFaq(faq.id)}
                      onKeyDown={(e) => handleTriggerKeyDown(e, index)}
                    >
                      <span
                        className="contact-faq-item__index"
                        aria-hidden="true"
                      >
                        {formatIndex(index)}
                      </span>
                      <span className="contact-faq-item__question">
                        {faq.question}
                      </span>
                      <span
                        className="contact-faq-item__indicator"
                        aria-hidden="true"
                      >
                        <span className="contact-faq-item__bar" />
                        <span className="contact-faq-item__bar" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={btnId}
                    aria-hidden={!isOpen}
                    className={`contact-faq-item__collapse ${
                      isOpen ? 'is-open' : ''
                    }`}
                  >
                    <div className="contact-faq-item__collapse-inner">
                      <div className="contact-faq-item__answer">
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
