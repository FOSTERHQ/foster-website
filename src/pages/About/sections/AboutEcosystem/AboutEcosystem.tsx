import { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../../../constants/siteConfig';
import { aboutEcosystemContributions } from '../../aboutPageData';
import './AboutEcosystem.css';

export function AboutEcosystem() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-about-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="about-ecosystem surface-subtle"
      aria-labelledby="about-ecosystem-heading"
    >
      <Container className="about-section__inner">
        <div className="about-ecosystem__top" data-about-reveal>
          <SectionHeading
            id="about-ecosystem-heading"
            eyebrow="The FOSTER Ecosystem"
            title="Five connected pillars in development."
            description="Each planned module reinforces the others—bringing daily communication and structured work closer together inside one environment."
          />
          <div className="about-ecosystem__action">
            <Button
              to={siteConfig.routes.products}
              variant="outline"
              size="md"
              icon={<ArrowRight size={16} strokeWidth={1.75} />}
              iconPosition="right"
            >
              Explore Products Overview
            </Button>
          </div>
        </div>

        <ul className="about-ecosystem__list">
          {aboutEcosystemContributions.map((item) => (
            <li
              key={item.id}
              className="about-ecosystem-row"
              data-about-reveal
            >
              <span className="about-ecosystem-row__index">{item.index}</span>
              <div className="about-ecosystem-row__main">
                <div className="about-ecosystem-row__title-row">
                  <h3 className="about-ecosystem-row__name">{item.name}</h3>
                  <span className="about-ecosystem-row__badge">
                    Planned capability
                  </span>
                </div>
                <p className="about-ecosystem-row__desc">{item.contribution}</p>
              </div>
              <Link to={item.homeHash} className="about-ecosystem-row__link">
                <span>View showcase</span>
                <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
