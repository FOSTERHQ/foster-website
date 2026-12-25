import { useLayoutEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { animateStaggeredReveal } from '../../animations/animationUtils';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { TextMotion } from '../../components/TextMotion/TextMotion';
import { siteConfig } from '../../constants/siteConfig';
import { securityIntro } from './securityData';
import { AccountSecurityPreview } from './components/AccountSecurityPreview/AccountSecurityPreview';
import { CommunicationControlPreview } from './components/CommunicationControlPreview/CommunicationControlPreview';
import { OrganizationAccessPreview } from './components/OrganizationAccessPreview/OrganizationAccessPreview';
import { PrivacyPreview } from './components/PrivacyPreview/PrivacyPreview';
import { TrustPrinciples } from './components/TrustPrinciples/TrustPrinciples';
import './Security.css';

export function Security() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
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
        <header className="security-intro">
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
            <TextMotion
              as="p"
              variant="paragraph"
              delay={0.14}
              className="security-intro__note"
            >
              {securityIntro.asideNote}
            </TextMotion>
            <div data-security-reveal>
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
