import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ChevronDown,
  Info,
  RotateCcw,
} from 'lucide-react';
import {
  animateStaggeredReveal,
  prefersReducedMotion,
} from '../../animations/animationUtils';
import { gsap } from '../../animations/gsapConfig';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { Logo } from '../../components/Logo/Logo';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../constants/siteConfig';
import {
  contactCategories,
  contactClosingCta,
  contactFaqs,
  contactHeroData,
} from './contactPageData';
import type { EnquiryCategoryId } from './contactPageData';
import './Contact.css';

interface ContactFormValues {
  fullName: string;
  email: string;
  subject: string;
  category: '' | EnquiryCategoryId;
  message: string;
}

type FormErrors = Partial<Record<keyof ContactFormValues, string>>;

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  subject: '',
  category: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MESSAGE_MIN_LENGTH = 20;
const MESSAGE_MAX_LENGTH = 1500;

function validateContactForm(values: ContactFormValues): FormErrors {
  const errors: FormErrors = {};
  const trimmedName = values.fullName.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.fullName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  } else if (trimmedName.length > 100) {
    errors.fullName = 'Full name must be 100 characters or fewer.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail) || trimmedEmail.length > 160) {
    errors.email = 'Please enter a valid email address (e.g. name@domain.com).';
  }

  if (!trimmedSubject) {
    errors.subject = 'Please enter a brief subject.';
  } else if (trimmedSubject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  } else if (trimmedSubject.length > 140) {
    errors.subject = 'Subject must be 140 characters or fewer.';
  }

  if (!values.category) {
    errors.category = 'Please choose an enquiry category.';
  }

  if (!trimmedMessage) {
    errors.message = 'Please enter your message.';
  } else if (trimmedMessage.length < MESSAGE_MIN_LENGTH) {
    errors.message = `Message must be at least ${MESSAGE_MIN_LENGTH} characters.`;
  } else if (trimmedMessage.length > MESSAGE_MAX_LENGTH) {
    errors.message = `Message cannot exceed ${MESSAGE_MAX_LENGTH} characters.`;
  }

  return errors;
}

export function Contact() {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const formHeadingRef = useRef<HTMLHeadingElement>(null);
  const submitTimerRef = useRef<number | null>(null);

  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [hasSubmittedAttempt, setHasSubmittedAttempt] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deliveryState, setDeliveryState] = useState<
    'idle' | 'backend-unavailable'
  >('idle');
  const [openFaqId, setOpenFaqId] = useState<string | null>(contactFaqs[0].id);

  /* Above-the-fold Hero animation */
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-contact-hero]', {
        opacity: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
      });
    }, heroEl);

    return () => ctx.revert();
  }, []);

  /* Per-section ScrollTrigger choreography below hero */
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const sections = Array.from(
      root.querySelectorAll<HTMLElement>('section:not(.contact-hero)'),
    );
    const cleanups = sections.map((sec) =>
      animateStaggeredReveal(sec, '[data-contact-reveal]', sec),
    );

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const updateField = <K extends keyof ContactFormValues>(
    field: K,
    nextValue: ContactFormValues[K],
  ) => {
    const nextValues = { ...values, [field]: nextValue };
    setValues(nextValues);
    if (deliveryState !== 'idle') {
      setDeliveryState('idle');
    }
    if (hasSubmittedAttempt) {
      setErrors(validateContactForm(nextValues));
    }
  };

  const handleSelectCategoryCard = (categoryId: EnquiryCategoryId) => {
    updateField('category', categoryId);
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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    setHasSubmittedAttempt(true);
    setDeliveryState('idle');

    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstErrorKey = (
        ['fullName', 'email', 'subject', 'category', 'message'] as const
      ).find((key) => validationErrors[key]);
      const idMap: Record<keyof ContactFormValues, string> = {
        fullName: 'contact-full-name',
        email: 'contact-email',
        subject: 'contact-subject',
        category: 'contact-category',
        message: 'contact-message',
      };
      if (firstErrorKey) {
        document.getElementById(idMap[firstErrorKey])?.focus();
      }
      return;
    }

    /* No contact backend API exists in the project; enter loading state briefly then report honestly */
    setIsSubmitting(true);
    submitTimerRef.current = window.setTimeout(() => {
      setIsSubmitting(false);
      setDeliveryState('backend-unavailable');
    }, 350);
  };

  const handleResetForm = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setHasSubmittedAttempt(false);
    setDeliveryState('idle');
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const selectedCategoryObj = contactCategories.find(
    (c) => c.id === values.category,
  );
  const errorCount = Object.keys(errors).length;

  return (
    <div ref={pageRef} className="contact-page">
      {/* 1. Contact Hero */}
      <section
        ref={heroRef}
        className="contact-hero"
        aria-labelledby="contact-hero-heading"
      >
        <Container className="contact-hero__inner">
          <div className="contact-hero__grid">
            <div className="contact-hero__content" data-contact-hero>
              <SectionHeading
                id="contact-hero-heading"
                eyebrow={contactHeroData.eyebrow}
                headingAs="h1"
                titleSize="display"
                title={contactHeroData.title}
                description={contactHeroData.description}
              />
            </div>

            <aside
              className="contact-hero__status surface-obsidian"
              aria-label="Contact availability status"
              data-contact-hero
            >
              <div className="contact-status__head">
                <Logo
                  variant="symbol-white"
                  size="sm"
                  alt=""
                  className="contact-status__symbol"
                />
                <span>{contactHeroData.deliveryStatusHeadline}</span>
              </div>
              <p className="contact-status__note">
                {contactHeroData.deliveryStatusNote}
              </p>
              <p className="contact-status__omission">
                Verified direct email, phone, and office details are omitted
                until official communication channels are published.
              </p>
            </aside>
          </div>
        </Container>
      </section>

      {/* 2. Contact Categories */}
      <section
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
              const isSelected = values.category === cat.id;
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
                  onClick={() => handleSelectCategoryCard(cat.id)}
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

      {/* 3. Accessible Contact Form */}
      <section
        id="contact-form-section"
        className="contact-form-section"
        aria-labelledby="contact-form-heading"
      >
        <Container className="contact-section__inner">
          <div className="contact-form-layout">
            <div className="contact-form-aside" data-contact-reveal>
              <SectionHeading
                id="contact-form-heading"
                eyebrow="Enquiry Form"
                title="Share details about your enquiry."
                description="All required fields validate on the client before submission so missing or malformed entries are flagged clearly."
              />

              <div className="contact-form-disclosure">
                <div className="contact-form-disclosure__head">
                  <Info size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>Delivery Availability</span>
                </div>
                <p>
                  No live backend mail server or API endpoint is connected yet.
                  Submitting valid details checks validation states and confirms
                  honestly that automated delivery is not configured.
                </p>
                {selectedCategoryObj ? (
                  <p className="contact-form-disclosure__selected">
                    Current topic: <strong>{selectedCategoryObj.label}</strong>
                  </p>
                ) : null}
              </div>
            </div>

            <div className="contact-form-card" data-contact-reveal>
              <h3 ref={formHeadingRef} className="contact-form-card__title">
                Send an Enquiry Draft
              </h3>

              {hasSubmittedAttempt && errorCount > 0 ? (
                <div
                  className="contact-alert contact-alert--validation"
                  role="alert"
                >
                  <AlertCircle size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    Please review {errorCount}{' '}
                    {errorCount === 1 ? 'field' : 'fields'} highlighted below
                    before continuing.
                  </span>
                </div>
              ) : null}

              {deliveryState === 'backend-unavailable' ? (
                <div
                  id="contact-delivery-notice"
                  className="contact-alert contact-alert--unavailable surface-obsidian"
                  role="status"
                  aria-live="polite"
                >
                  <div className="contact-alert__head">
                    <Info size={16} strokeWidth={1.75} aria-hidden="true" />
                    <strong>Message delivery is not yet configured</strong>
                  </div>
                  <p>
                    Your enquiry passed all client-side validation checks, but
                    actual backend message delivery is not connected on this
                    website yet. No information has been transmitted or saved.
                  </p>
                  <button
                    type="button"
                    className="contact-alert__reset"
                    onClick={handleResetForm}
                  >
                    <RotateCcw size={13} strokeWidth={1.75} aria-hidden="true" />
                    <span>Clear form draft</span>
                  </button>
                </div>
              ) : null}

              <form
                className="contact-form"
                onSubmit={handleSubmit}
                noValidate
                aria-busy={isSubmitting}
              >
                <div className="contact-form__row">
                  <div className="contact-field">
                    <label htmlFor="contact-full-name" className="contact-label">
                      Full name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      disabled={isSubmitting}
                      value={values.fullName}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? 'contact-full-name-error' : undefined
                      }
                      className={`contact-input ${
                        errors.fullName ? 'is-invalid' : ''
                      }`}
                      placeholder="Alex Morgan"
                      onChange={(e) => updateField('fullName', e.target.value)}
                    />
                    {errors.fullName ? (
                      <p
                        id="contact-full-name-error"
                        className="contact-error"
                        role="alert"
                      >
                        {errors.fullName}
                      </p>
                    ) : null}
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-email" className="contact-label">
                      Email address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      disabled={isSubmitting}
                      value={values.email}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'contact-email-error' : undefined
                      }
                      className={`contact-input ${
                        errors.email ? 'is-invalid' : ''
                      }`}
                      placeholder="you@domain.com"
                      onChange={(e) => updateField('email', e.target.value)}
                    />
                    {errors.email ? (
                      <p
                        id="contact-email-error"
                        className="contact-error"
                        role="alert"
                      >
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="contact-form__row">
                  <div className="contact-field">
                    <label htmlFor="contact-category" className="contact-label">
                      Enquiry category <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="contact-category"
                      name="category"
                      required
                      disabled={isSubmitting}
                      value={values.category}
                      aria-invalid={Boolean(errors.category)}
                      aria-describedby={
                        errors.category ? 'contact-category-error' : undefined
                      }
                      className={`contact-input contact-select ${
                        errors.category ? 'is-invalid' : ''
                      }`}
                      onChange={(e) =>
                        updateField(
                          'category',
                          e.target.value as ContactFormValues['category'],
                        )
                      }
                    >
                      <option value="">Select an enquiry category</option>
                      {contactCategories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.label}
                        </option>
                      ))}
                    </select>
                    {errors.category ? (
                      <p
                        id="contact-category-error"
                        className="contact-error"
                        role="alert"
                      >
                        {errors.category}
                      </p>
                    ) : null}
                  </div>

                  <div className="contact-field">
                    <label htmlFor="contact-subject" className="contact-label">
                      Subject <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      disabled={isSubmitting}
                      value={values.subject}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? 'contact-subject-error' : undefined
                      }
                      className={`contact-input ${
                        errors.subject ? 'is-invalid' : ''
                      }`}
                      placeholder="Brief topic summary"
                      onChange={(e) => updateField('subject', e.target.value)}
                    />
                    {errors.subject ? (
                      <p
                        id="contact-subject-error"
                        className="contact-error"
                        role="alert"
                      >
                        {errors.subject}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="contact-field">
                  <div className="contact-label-row">
                    <label htmlFor="contact-message" className="contact-label">
                      Message <span aria-hidden="true">*</span>
                    </label>
                    <span
                      id="contact-message-count"
                      className="contact-char-count"
                    >
                      {values.message.trim().length} / {MESSAGE_MAX_LENGTH}{' '}
                      characters
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    disabled={isSubmitting}
                    value={values.message}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message
                        ? 'contact-message-error contact-message-count'
                        : 'contact-message-count'
                    }
                    className={`contact-input contact-textarea ${
                      errors.message ? 'is-invalid' : ''
                    }`}
                    placeholder="Share your question, context, or product feedback (minimum 20 characters)."
                    onChange={(e) => updateField('message', e.target.value)}
                  />
                  {errors.message ? (
                    <p
                      id="contact-message-error"
                      className="contact-error"
                      role="alert"
                    >
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="contact-form__submit-row">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    loading={isSubmitting}
                    disabled={isSubmitting}
                    icon={<ArrowRight size={18} strokeWidth={1.75} />}
                    iconPosition="right"
                  >
                    {isSubmitting ? 'Validating Enquiry...' : 'Submit Enquiry'}
                  </Button>
                  <button
                    type="button"
                    className="contact-clear-link"
                    disabled={isSubmitting}
                    onClick={handleResetForm}
                  >
                    Reset form
                  </button>
                </div>
              </form>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. FAQ Section */}
      <section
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

      {/* 5. Final Closing CTA */}
      <section className="contact-cta" aria-labelledby="contact-cta-heading">
        <Container>
          <div
            className="contact-cta__banner surface-obsidian"
            data-contact-reveal
          >
            <div className="contact-cta__content">
              <SectionHeading
                id="contact-cta-heading"
                eyebrow={contactClosingCta.eyebrow}
                title={contactClosingCta.title}
                description={contactClosingCta.description}
                inverse
              />

              <div className="contact-cta__actions">
                <Button
                  to={siteConfig.routes.products}
                  variant="light"
                  size="lg"
                  icon={<ArrowRight size={18} strokeWidth={1.75} />}
                  iconPosition="right"
                >
                  Explore Products
                </Button>
                <Button
                  to={siteConfig.routes.about}
                  variant="outline"
                  size="lg"
                >
                  About FOSTER
                </Button>
              </div>
            </div>

            <div className="contact-cta__mark">
              <Logo variant="stacked-light" size="md" alt="FOSTER" />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
