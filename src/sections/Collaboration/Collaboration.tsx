import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { getProductPillar } from '../../data/productData';
import './Collaboration.css';

export function Collaboration() {
  const pillar = getProductPillar('collaboration');

  return (
    <section
      id="collaboration"
      className="collaboration-section"
      aria-label={pillar.eyebrow}
    >
      <Container className="collaboration-section__inner">
        <SectionHeading
          eyebrow={pillar.eyebrow}
          title={pillar.title}
          description={pillar.summary}
        />
        <ul className="collaboration-section__highlights">
          {pillar.highlights.map((item) => (
            <li key={item} className="collaboration-section__highlight">
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
