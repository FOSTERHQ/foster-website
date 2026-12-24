import { useState } from 'react';
import { prefersReducedMotion } from '../../animations/animationUtils';
import type { EnquiryCategoryId } from './contactPageData';
import { ContactCategories } from './sections/ContactCategories/ContactCategories';
import { ContactCta } from './sections/ContactCta/ContactCta';
import { ContactFaq } from './sections/ContactFaq/ContactFaq';
import { ContactFormSection } from './sections/ContactFormSection/ContactFormSection';
import { ContactHero } from './sections/ContactHero/ContactHero';
import './Contact.css';

export function Contact() {
  const [selectedCategory, setSelectedCategory] = useState<
    '' | EnquiryCategoryId
  >('');

  const handleSelectCategoryCard = (categoryId: EnquiryCategoryId) => {
    setSelectedCategory(categoryId);
    const formSection = document.getElementById('contact-form-section');
    if (formSection) {
      formSection.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    }
    window.setTimeout(() => {
      document.getElementById('contact-category')?.focus();
    }, 150);
  };

  return (
    <div className="contact-page">
      <ContactHero />
      <ContactCategories
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategoryCard}
      />
      <ContactFormSection
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
      <ContactFaq />
      <ContactCta />
    </div>
  );
}
