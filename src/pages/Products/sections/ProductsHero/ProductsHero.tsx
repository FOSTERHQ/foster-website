import { useLayoutEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { prefersReducedMotion } from '../../../../animations/animationUtils';
import { gsap } from '../../../../animations/gsapConfig';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { DotGridBackground } from '../../../../components/DotGridBackground/DotGridBackground';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { TiltCard } from '../../../../components/TiltCard/TiltCard';
import { siteConfig } from '../../../../constants/siteConfig';
import { scrollToTarget } from '../../../../utils/scrollUtils';
import {
  productsCapabilities,
  productsHeroData,
} from '../../productsPageData';
import './ProductsHero.css';

export function ProductsHero() {
  const heroRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || prefersReducedMotion()) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-products-hero]', {
        opacity: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity,willChange',
      });
    }, heroEl);

    return () => ctx.revert();
  }, []);

  const scrollToCapabilities = () => {
    scrollToTarget('products-capabilities');
  };

  return (
    <section
      ref={heroRef}
      className="products-hero"
      aria-labelledby="products-hero-heading"
    >
      <DotGridBackground mask="radial" />

      <Container className="products-hero__inner">
        <div className="products-hero__grid">
          <div className="products-hero__content">
            <SectionHeading
              id="products-hero-heading"
              eyebrow={productsHeroData.eyebrow}
              headingAs="h1"
              titleSize="display"
              title={productsHeroData.title}
              description={productsHeroData.description}
            />

            <div className="products-hero__actions" data-products-hero>
              <Button
                type="button"
                variant="primary"
                size="lg"
                icon={<ArrowRight size={18} strokeWidth={1.75} />}
                iconPosition="right"
                onClick={scrollToCapabilities}
              >
                Explore Capabilities
              </Button>
              <Button
                to={siteConfig.routes.contact}
                variant="outline"
                size="lg"
              >
                Connect with FOSTER
              </Button>
            </div>
          </div>

          <TiltCard
            as="aside"
            stageClassName="products-hero__blueprint-stage"
            className="products-hero__blueprint"
            aria-label="FOSTER platform index"
            maxTiltX={8}
            maxTiltY={10}
            maxShift={5}
            data-products-hero=""
          >
            <div className="products-blueprint__head tilt-card__depth-2">
              <div className="products-blueprint__brand">
                <Logo
                  variant="symbol-white"
                  size="sm"
                  alt=""
                  className="products-blueprint__symbol"
                />
                <span>FOSTER Ecosystem Index</span>
              </div>
              <span className="products-blueprint__tag">5 Core Modules</span>
            </div>

            <ul className="products-blueprint__list tilt-card__depth-1">
              {productsCapabilities.map((item) => (
                <li key={item.id} className="products-blueprint__item">
                  <a
                    href={`#capability-${item.id}`}
                    className="products-blueprint__link"
                    onClick={(event) => {
                      const targetId = `capability-${item.id}`;
                      if (!scrollToTarget(targetId)) {
                        return;
                      }
                      event.preventDefault();
                      if (window.location.hash !== `#${targetId}`) {
                        window.history.replaceState(null, '', `#${targetId}`);
                      }
                    }}
                  >
                    <span className="products-blueprint__index">
                      {item.index}
                    </span>
                    <span className="products-blueprint__name">{item.name}</span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <p className="products-blueprint__note tilt-card__depth-1">
              {productsHeroData.architectureNote}
            </p>
          </TiltCard>
        </div>
      </Container>
    </section>
  );
}
