import { siteConfig } from '../../constants/siteConfig';
import { productPillars } from '../../data/productData';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import './Products.css';

export function Products() {
  return (
    <section className="products-page">
      <Container className="products-page__inner">
        <SectionHeading
          eyebrow="Products"
          headingAs="h1"
          title="Built as one ecosystem for modern teams."
          description="Explore the core modules that power communication, collaboration, meetings, productivity and security inside the FOSTER platform."
        />

        <ul className="products-page__list">
          {productPillars.map((pillar) => (
            <li key={pillar.id} className="products-page__item">
              <p className="products-page__item-eyebrow">{pillar.eyebrow}</p>
              <h2>{pillar.title}</h2>
              <p className="text-secondary">{pillar.summary}</p>
            </li>
          ))}
        </ul>

        <div className="products-page__actions">
          <Button to={siteConfig.routes.download} variant="primary">
            Download FOSTER
          </Button>
          <Button to={siteConfig.routes.contact} variant="secondary">
            Request Product Overview
          </Button>
        </div>
      </Container>
    </section>
  );
}
