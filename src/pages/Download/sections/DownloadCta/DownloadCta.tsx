import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { Logo } from '../../../../components/Logo/Logo';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../../../constants/siteConfig';
import { initDownloadSectionEffects } from '../../downloadEffects';
import { downloadClosingCta } from '../../downloadPageData';
import './DownloadCta.css';

export function DownloadCta() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return initDownloadSectionEffects(root);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="download-cta"
      aria-labelledby="download-cta-heading"
    >
      <Container>
        <div
          className="download-cta__banner surface-obsidian"
          data-download-reveal="single"
          data-cursor-surface
        >
          <div className="download-cta__content">
            <SectionHeading
              id="download-cta-heading"
              eyebrow={downloadClosingCta.eyebrow}
              title={downloadClosingCta.title}
              description={downloadClosingCta.description}
              inverse
            />

            <div className="download-cta__actions">
              <Button
                to={siteConfig.routes.products}
                variant="light"
                size="lg"
                icon={
                  <ArrowRight
                    size={18}
                    strokeWidth={1.75}
                    className="download-arrow-right"
                  />
                }
                iconPosition="right"
              >
                Explore FOSTER Products
              </Button>
              <Button
                to={siteConfig.routes.contact}
                variant="outline"
                size="lg"
              >
                Contact FOSTER Team
              </Button>
            </div>
          </div>

          <div className="download-cta__mark">
            <Logo
              variant="app-icon-inverse"
              size="lg"
              alt=""
              loading="lazy"
            />
            <span className="download-cta__tagline">{siteConfig.tagline}</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
