import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { AlertCircle, ArrowRight, Info, RotateCcw } from 'lucide-react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { TextMotion } from '../../../../components/TextMotion/TextMotion';
import { contactCategories } from '../../contactPageData';
import type { EnquiryCategoryId } from '../../contactPageData';
import './ContactFormSection.css';

interface TextFields {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface AllFormValues extends TextFields {
  category: '' | EnquiryCategoryId;
}

type FormErrors = Partial<Record<keyof AllFormValues, string>>;

const INITIAL_TEXT_FIELDS: TextFields = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MESSAGE_MIN_LENGTH = 20;
const MESSAGE_MAX_LENGTH = 1500;

function validateContactForm(values: AllFormValues): FormErrors {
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

export interface ContactFormSectionProps {
  selectedCategory: '' | EnquiryCategoryId;
  onCategoryChange: (nextCategory: '' | EnquiryCategoryId) => void;
}

export function ContactFormSection({
  selectedCategory,
  onCategoryChange,
}: ContactFormSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const submitTimerRef = useRef<number | null>(null);

  const [fields, setFields] = useState<TextFields>(INITIAL_TEXT_FIELDS);
  const [errors, setErrors] = useState<FormErrors>({});
  const [hasSubmittedAttempt, setHasSubmittedAttempt] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deliveryState, setDeliveryState] = useState<
    'idle' | 'backend-unavailable'
  >('idle');

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-contact-reveal]', root);
  }, []);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) {
        window.clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const updateTextField = <K extends keyof TextFields>(
    field: K,
    nextValue: string,
  ) => {
    const nextFields = { ...fields, [field]: nextValue };
    setFields(nextFields);
    if (deliveryState !== 'idle') {
      setDeliveryState('idle');
    }
    if (hasSubmittedAttempt) {
      setErrors(
        validateContactForm({ ...nextFields, category: selectedCategory }),
      );
    }
  };

  const handleCategorySelect = (nextCategory: '' | EnquiryCategoryId) => {
    onCategoryChange(nextCategory);
    if (deliveryState !== 'idle') {
      setDeliveryState('idle');
    }
    if (hasSubmittedAttempt) {
      setErrors(validateContactForm({ ...fields, category: nextCategory }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    setHasSubmittedAttempt(true);
    setDeliveryState('idle');

    const validationErrors = validateContactForm({
      ...fields,
      category: selectedCategory,
    });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstErrorKey = (
        ['fullName', 'email', 'subject', 'category', 'message'] as const
      ).find((key) => validationErrors[key]);
      const idMap: Record<keyof AllFormValues, string> = {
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
    setFields(INITIAL_TEXT_FIELDS);
    onCategoryChange('');
    setErrors({});
    setHasSubmittedAttempt(false);
    setDeliveryState('idle');
  };

  const selectedCategoryObj = contactCategories.find(
    (c) => c.id === selectedCategory,
  );
  const errorCount = Object.keys(errors).length;

  return (
    <section
      ref={sectionRef}
      id="contact-form-section"
      className="contact-form-section"
      aria-labelledby="contact-form-heading"
    >
      <Container className="contact-section__inner">
        <div className="contact-form-layout">
          <div className="contact-form-aside">
            <SectionHeading
              id="contact-form-heading"
              eyebrow="Enquiry Form"
              title="Share details about your enquiry."
              description="All required fields validate on the client before submission so missing or malformed entries are flagged clearly."
            />

            <div className="contact-form-disclosure" data-contact-reveal>
              <div className="contact-form-disclosure__head">
                <Info size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Delivery Availability</span>
              </div>
              <TextMotion as="p" variant="paragraph" delay={0.1}>
                No live backend mail server or API endpoint is connected yet.
                Submitting valid details checks validation states and confirms
                honestly that automated delivery is not configured.
              </TextMotion>
              {selectedCategoryObj ? (
                <p className="contact-form-disclosure__selected">
                  Current topic: <strong>{selectedCategoryObj.label}</strong>
                </p>
              ) : null}
            </div>
          </div>

          <div className="contact-form-card" data-contact-reveal>
            <TextMotion
              as="h3"
              variant="heading"
              className="contact-form-card__title"
            >
              Send an Enquiry Draft
            </TextMotion>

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
                    value={fields.fullName}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? 'contact-full-name-error' : undefined
                    }
                    className={`contact-input ${
                      errors.fullName ? 'is-invalid' : ''
                    }`}
                    placeholder="Alex Morgan"
                    onChange={(e) =>
                      updateTextField('fullName', e.target.value)
                    }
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
                    value={fields.email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? 'contact-email-error' : undefined
                    }
                    className={`contact-input ${
                      errors.email ? 'is-invalid' : ''
                    }`}
                    placeholder="you@domain.com"
                    onChange={(e) => updateTextField('email', e.target.value)}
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
                    value={selectedCategory}
                    aria-invalid={Boolean(errors.category)}
                    aria-describedby={
                      errors.category ? 'contact-category-error' : undefined
                    }
                    className={`contact-input contact-select ${
                      errors.category ? 'is-invalid' : ''
                    }`}
                    onChange={(e) =>
                      handleCategorySelect(
                        e.target.value as '' | EnquiryCategoryId,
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
                    value={fields.subject}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? 'contact-subject-error' : undefined
                    }
                    className={`contact-input ${
                      errors.subject ? 'is-invalid' : ''
                    }`}
                    placeholder="Brief topic summary"
                    onChange={(e) => updateTextField('subject', e.target.value)}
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
                    {fields.message.trim().length} / {MESSAGE_MAX_LENGTH}{' '}
                    characters
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  disabled={isSubmitting}
                  value={fields.message}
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
                  onChange={(e) => updateTextField('message', e.target.value)}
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
  );
}
