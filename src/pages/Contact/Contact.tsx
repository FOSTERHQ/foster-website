import { siteConfig } from '../../constants/siteConfig';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import './Contact.css';

export function Contact() {
  return (
    <section className="contact-page">
      <Container size="narrow" className="contact-page__inner">
        <SectionHeading
          eyebrow="Contact"
          headingAs="h1"
          title="Connect with the FOSTER team."
          description="Reach out for product inquiries, enterprise onboarding or partnership conversations."
        />

        <div className="contact-page__card">
          <h2>Direct inquiries</h2>
          <p className="text-secondary">
            Contact form and support routing will be integrated here. In the
            meantime, reach us at{' '}
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="contact-page__email"
            >
              {siteConfig.contactEmail}
            </a>
            .
          </p>
          <div className="contact-page__actions">
            <Button to={siteConfig.routes.home} variant="secondary">
              Back to Home
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
