import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import {
  productEcosystemOverview,
  productPillars,
} from '../../data/productData';
import './ProductEcosystem.css';

export function ProductEcosystem() {
  return (
    <section
      id="ecosystem"
      className="product-ecosystem-section"
      aria-label={productEcosystemOverview.eyebrow}
    >
      <Container className="product-ecosystem-section__inner">
        <SectionHeading
          eyebrow={productEcosystemOverview.eyebrow}
          title={productEcosystemOverview.title}
          description={productEcosystemOverview.description}
        />

        <ul className="product-ecosystem-section__grid">
          {productPillars.map((pillar) => (
            <li key={pillar.id} className="product-ecosystem-section__card">
              <p className="product-ecosystem-section__card-eyebrow">
                {pillar.eyebrow}
              </p>
              <h3 className="product-ecosystem-section__card-title">
                {pillar.title}
              </h3>
              <p className="product-ecosystem-section__card-summary">
                {pillar.summary}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
