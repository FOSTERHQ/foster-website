import { useEffect, useLayoutEffect, useRef } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { prefersReducedMotion } from '../../../../animations/animationUtils';
import { gsap } from '../../../../animations/gsapConfig';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { contactCategories } from '../../contactPageData';
import type { EnquiryCategoryId } from '../../contactPageData';
import './ContactCategories.css';

export interface ContactCategoriesProps {
  selectedCategory: '' | EnquiryCategoryId;
  onSelectCategory: (categoryId: EnquiryCategoryId) => void;
}

export function ContactCategories({
  selectedCategory,
  onSelectCategory,
}: ContactCategoriesProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const activeCategory = contactCategories.find(
    (cat) => cat.id === selectedCategory,
  );

  /* Coordinated ScrollTrigger reveal for header & category cards */
  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-cat-reveal="header"]', {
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

      gsap.from('[data-cat-reveal="card"]', {
        opacity: 0,
        y: 18,
        duration: 0.48,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: '[data-cat-grid]',
          start: 'top 84%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  /* Cursor-reactive monochrome spotlight on category cards (fine pointer only) */
  useEffect(() => {
    const root = sectionRef.current;
    if (
      !root ||
      prefersReducedMotion() ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    const cards = Array.from(
      root.querySelectorAll<HTMLElement>('[data-cat-card]'),
    );
    const cleanups: Array<() => void> = [];

    cards.forEach((card) => {
      let frameId: number | null = null;
      let pointerX = 0;
      let pointerY = 0;

      const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        const rect = card.getBoundingClientRect();
        pointerX = event.clientX - rect.left;
        pointerY = event.clientY - rect.top;

        if (frameId === null) {
          frameId = window.requestAnimationFrame(() => {
            card.style.setProperty('--cat-cursor-x', `${pointerX}px`);
            card.style.setProperty('--cat-cursor-y', `${pointerY}px`);
            card.style.setProperty('--cat-cursor-active', '1');
            frameId = null;
          });
        }
      };

      const handlePointerLeave = () => {
        card.style.setProperty('--cat-cursor-active', '0');
      };

      card.addEventListener('pointermove', handlePointerMove);
      card.addEventListener('pointerleave', handlePointerLeave);

      cleanups.push(() => {
        if (frameId !== null) {
          window.cancelAnimationFrame(frameId);
        }
        card.removeEventListener('pointermove', handlePointerMove);
        card.removeEventListener('pointerleave', handlePointerLeave);
        card.style.removeProperty('--cat-cursor-active');
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="contact-categories surface-subtle"
      aria-labelledby="contact-categories-heading"
    >
      <Container className="contact-section__inner">
        <div
          className="contact-categories__top"
          data-cat-reveal="header"
        >
          <div className="contact-section__header">
            <SectionHeading
              id="contact-categories-heading"
              eyebrow="Enquiry Purposes"
              title="Choose a contact topic."
              description="Select a category below to prefill the form topic or inspect how enquiries are organized."
            />
          </div>

          <div
            className={`contact-categories__status ${activeCategory ? 'is-active' : ''
              }`}
            aria-live="polite"
          >
            <span
              className="contact-categories__status-dot"
              aria-hidden="true"
            />
            <span>
              {activeCategory
                ? `Active topic: ${activeCategory.label}`
                : 'Select a topic to prefill'}
            </span>
          </div>
        </div>

        <div className="contact-categories__grid" data-cat-grid>
          {contactCategories.map((cat) => {
            const isSelected = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                id={`contact-cat-card-${cat.id}`}
                type="button"
                aria-pressed={isSelected}
                className={`contact-cat-card ${isSelected ? 'is-selected' : ''
                  }`}
                data-cat-card
                data-cat-reveal="card"
                onClick={() => onSelectCategory(cat.id)}
              >
                <div className="contact-cat-card__top">
                  <span className="contact-cat-card__index">{cat.index}</span>
                  <span
                    className={`contact-cat-card__badge ${isSelected ? 'is-visible' : ''
                      }`}
                    aria-hidden={!isSelected}
                  >
                    <Check size={12} strokeWidth={2.25} aria-hidden="true" />
                    <span>Selected</span>
                  </span>
                </div>

                <div className="contact-cat-card__body">
                  <span className="contact-cat-card__title">{cat.label}</span>
                  <span className="contact-cat-card__desc">
                    {cat.description}
                  </span>
                </div>

                <div className="contact-cat-card__foot" aria-hidden="true">
                  <span className="contact-cat-card__cue">
                    {isSelected ? 'Prefilled in form' : 'Select topic'}
                  </span>
                  <span className="contact-cat-card__icon">
                    {isSelected ? (
                      <Check size={14} strokeWidth={2.25} />
                    ) : (
                      <ArrowRight size={14} strokeWidth={1.75} />
                    )}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
