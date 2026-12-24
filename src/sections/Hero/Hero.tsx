import { siteConfig } from '../../constants/siteConfig';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import './Hero.css';

export function Hero() {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <Container className="hero-section__inner">
        <div className="hero-section__content">
          <p className="hero-section__tagline">{siteConfig.tagline}</p>
          <SectionHeading
            headingAs="h1"
            title="A unified workspace for communication and collective progress."
            description={siteConfig.description}
          />
          <div className="hero-section__actions">
            <Button to={siteConfig.routes.download} variant="primary" size="lg">
              Download FOSTER
            </Button>
            <Button to={siteConfig.routes.products} variant="secondary" size="lg">
              Explore Products
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
