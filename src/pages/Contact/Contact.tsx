import { useState } from 'react';
import { scrollToTarget } from '../../utils/scrollUtils';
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
    scrollToTarget('contact-form-section', {
      onComplete: () => {
        document.getElementById('contact-category')?.focus({
          preventScroll: true,
        });
      },
    });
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
