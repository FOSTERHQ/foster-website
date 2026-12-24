import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { getProductPillar } from '../../data/productData';
import './Security.css';

export function Security() {
  const pillar = getProductPillar('security');

  return (
    <section
      id="security"
      className="security-section surface-dark"
      aria-label={pillar.eyebrow}
    >
      <Container className="security-section__inner">
        <SectionHeading
          eyebrow={pillar.eyebrow}
          title={pillar.title}
          description={pillar.summary}
          inverse
        />
        <ul className="security-section__highlights">
          {pillar.highlights.map((item) => (
            <li key={item} className="security-section__highlight">
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
