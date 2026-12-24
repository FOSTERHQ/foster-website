import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { getProductPillar } from '../../data/productData';
import './Meetings.css';

export function Meetings() {
  const pillar = getProductPillar('meetings');

  return (
    <section
      id="meetings"
      className="meetings-section"
      aria-label={pillar.eyebrow}
    >
      <Container className="meetings-section__inner">
        <SectionHeading
          eyebrow={pillar.eyebrow}
          title={pillar.title}
          description={pillar.summary}
        />
        <ul className="meetings-section__highlights">
          {pillar.highlights.map((item) => (
            <li key={item} className="meetings-section__highlight">
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
