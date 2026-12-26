import { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { platformInformationData } from '../../resourcesPageData';
import './PlatformInformation.css';

export function PlatformInformation() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-resources-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="platform-info"
      className="platform-info"
      aria-labelledby="platform-info-heading"
    >
      <Container className="resources-section__inner">
        <div className="resources-section__header">
          <SectionHeading
            id="platform-info-heading"
            eyebrow={platformInformationData.eyebrow}
            title={platformInformationData.title}
            description={platformInformationData.description}
          />
        </div>

        <ul className="platform-info__grid" data-resources-reveal>
          {platformInformationData.routes.map((item) => (
            <li key={item.id} className="platform-info__item">
              <Link to={item.path} className="platform-info__link">
                <div className="platform-info__head">
                  <span className="platform-info__route">
                    {item.routeLabel}
                  </span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.75}
                    className="platform-info__arrow"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="platform-info__title">{item.title}</h3>
                <p className="platform-info__desc">{item.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
