import { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { prefersReducedMotion } from '../../../../animations/animationUtils';
import { gsap } from '../../../../animations/gsapConfig';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../../../constants/siteConfig';
import {
  productsCapabilities,
  productsHeroData,
} from '../../productsPageData';
import './ProductsHero.css';

export function ProductsHero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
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
        ease: 'power2.out',
        clearProps: 'opacity,transform',
      });
    }, heroEl);

    return () => ctx.revert();
  }, []);

  const scrollToCapabilities = () => {
    const target = document.getElementById('products-capabilities');
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <section
      ref={heroRef}
      className="products-hero"
      aria-labelledby="products-hero-heading"
    >
      <Container className="products-hero__inner">
        <div className="products-hero__grid">
          <div className="products-hero__content" data-products-hero>
            <SectionHeading
              id="products-hero-heading"
              eyebrow={productsHeroData.eyebrow}
              headingAs="h1"
              titleSize="display"
              title={productsHeroData.title}
              description={productsHeroData.description}
            />

            <div className="products-hero__actions">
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

          <aside
            className="products-hero__blueprint surface-obsidian"
            aria-label="FOSTER platform index"
            data-products-hero
          >
            <div className="products-blueprint__head">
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

            <ul className="products-blueprint__list">
              {productsCapabilities.map((item) => (
                <li key={item.id} className="products-blueprint__item">
                  <a
                    href={`#capability-${item.id}`}
                    className="products-blueprint__link"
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

            <p className="products-blueprint__note">
              {productsHeroData.architectureNote}
            </p>
          </aside>
        </div>
      </Container>
    </section>
  );
}
