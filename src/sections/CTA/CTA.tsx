import { siteConfig } from '../../constants/siteConfig';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import './CTA.css';

export function CTA() {
  return (
    <section id="cta" className="cta-section" aria-label="Get started with FOSTER">
      <Container className="cta-section__inner">
        <SectionHeading
          eyebrow="Get Started"
          title="Bring your team conversations and work together."
          description="Download the FOSTER application or connect with our team to learn more about enterprise deployment."
          align="center"
        />
        <div className="cta-section__actions">
          <Button to={siteConfig.routes.download} variant="primary" size="lg">
            Download FOSTER
          </Button>
          <Button to={siteConfig.routes.contact} variant="secondary" size="lg">
            Contact Sales
          </Button>
        </div>
      </Container>
    </section>
  );
}
