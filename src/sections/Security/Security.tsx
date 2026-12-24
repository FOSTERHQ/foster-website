import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { animateStaggeredReveal } from '../../animations/animationUtils';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { siteConfig } from '../../constants/siteConfig';
import { securityIntro } from './securityData';
import { AccountSecurityPreview } from './components/AccountSecurityPreview';
import { CommunicationControlPreview } from './components/CommunicationControlPreview';
import { OrganizationAccessPreview } from './components/OrganizationAccessPreview';
import { PrivacyPreview } from './components/PrivacyPreview';
import { TrustPrinciples } from './components/TrustPrinciples';
import './Security.css';

export function Security() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-security-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="security"
      className="security-section surface-dark"
      aria-labelledby="security-heading"
    >
      <Container className="security-section__inner">
        <header className="security-intro" data-security-reveal>
          <div className="security-intro__heading">
            <SectionHeading
              id="security-heading"
              eyebrow={securityIntro.eyebrow}
              title={securityIntro.title}
              description={securityIntro.description}
              inverse
            />
          </div>

          <div className="security-intro__aside">
            <p className="security-intro__note">{securityIntro.asideNote}</p>
            <Button
              to={siteConfig.routes.contact}
              variant="outline"
              size="md"
              icon={<ArrowRight size={16} strokeWidth={1.75} />}
              iconPosition="right"
            >
              Ask About Planned Architecture
            </Button>
          </div>
        </header>

        <PrivacyPreview />

        <AccountSecurityPreview />

        <OrganizationAccessPreview />

        <CommunicationControlPreview />

        <TrustPrinciples />
      </Container>
    </section>
  );
}
