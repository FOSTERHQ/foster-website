import { useEffect, useRef } from 'react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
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

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-contact-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="contact-categories surface-subtle"
      aria-labelledby="contact-categories-heading"
    >
      <Container className="contact-section__inner">
        <div className="contact-section__header" data-contact-reveal>
          <SectionHeading
            id="contact-categories-heading"
            eyebrow="Enquiry Purposes"
            title="Choose a contact topic."
            description="Select a category below to prefill the form topic or inspect how enquiries are organized."
          />
        </div>

        <div className="contact-categories__grid">
          {contactCategories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`contact-cat-card-${cat.id}`}
                type="button"
                aria-pressed={isSelected}
                className={`contact-cat-card ${
                  isSelected ? 'is-selected' : ''
                }`}
                data-contact-reveal
                onClick={() => onSelectCategory(cat.id)}
              >
                <div className="contact-cat-card__top">
                  <span className="contact-cat-card__index">{cat.index}</span>
                  {isSelected ? (
                    <span className="contact-cat-card__active-tag">
                      Selected
                    </span>
                  ) : null}
                </div>
                <h3 className="contact-cat-card__title">{cat.label}</h3>
                <p className="contact-cat-card__desc">{cat.description}</p>
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
