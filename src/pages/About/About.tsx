import { siteConfig } from '../../constants/siteConfig';
import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import './About.css';

const BRAND_PRINCIPLES = [
  'Connection over complexity: make collaboration feel natural, not procedural.',
  'Clarity over noise: prioritize hierarchy, plain language and purposeful interfaces.',
  'Progress over hype: show real product value rather than making inflated claims.',
  'One ecosystem, many teams: support individual, small-team and enterprise contexts.',
] as const;

export function About() {
  return (
    <section className="about-page">
      <Container size="narrow" className="about-page__inner">
        <SectionHeading
          eyebrow="About FOSTER"
          headingAs="h1"
          title={siteConfig.tagline}
          description="FOSTER is a unified digital ecosystem where individuals, teams, startups and enterprises communicate, collaborate and grow together."
        />

        <div className="about-page__principles">
          <h2>Guiding principles</h2>
          <ul className="about-page__list">
            {BRAND_PRINCIPLES.map((principle) => (
              <li key={principle} className="text-secondary">
                {principle}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
