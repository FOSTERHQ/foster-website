import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { getProductPillar } from '../../data/productData';
import './Productivity.css';

export function Productivity() {
  const pillar = getProductPillar('productivity');

  return (
    <section
      id="productivity"
      className="productivity-section"
      aria-label={pillar.eyebrow}
    >
      <Container className="productivity-section__inner">
        <SectionHeading
          eyebrow={pillar.eyebrow}
          title={pillar.title}
          description={pillar.summary}
        />
        <ul className="productivity-section__highlights">
          {pillar.highlights.map((item) => (
            <li key={item} className="productivity-section__highlight">
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
