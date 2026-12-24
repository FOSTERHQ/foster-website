import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { getProductPillar } from '../../data/productData';
import './Communication.css';

export function Communication() {
  const pillar = getProductPillar('communication');

  return (
    <section
      id="communication"
      className="communication-section"
      aria-label={pillar.eyebrow}
    >
      <Container className="communication-section__inner">
        <SectionHeading
          eyebrow={pillar.eyebrow}
          title={pillar.title}
          description={pillar.summary}
        />
        <ul className="communication-section__highlights">
          {pillar.highlights.map((item) => (
            <li key={item} className="communication-section__highlight">
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
