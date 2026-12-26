import { useLayoutEffect, useRef } from 'react';
import { ArrowRight, MessageSquarePlus } from 'lucide-react';
import { animateStaggeredReveal } from '../../../../animations/animationUtils';
import { Button } from '../../../../components/Button/Button';
import { Container } from '../../../../components/Container/Container';
import { SectionHeading } from '../../../../components/SectionHeading/SectionHeading';
import { communityFeedbackData } from '../../roadmapData';
import './CommunityFeedback.css';

export function CommunityFeedback() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-roadmap-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="community-feedback"
      className="community-feedback"
      aria-labelledby="community-feedback-heading"
    >
      <Container>
        <div className="feedback-box" data-roadmap-reveal>
          <div className="feedback-box__copy">
            <SectionHeading
              id="community-feedback-heading"
              eyebrow={communityFeedbackData.eyebrow}
              title={communityFeedbackData.title}
              description={communityFeedbackData.description}
            />
            <p className="feedback-box__note">
              <MessageSquarePlus
                size={15}
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{communityFeedbackData.transparencyNote}</span>
            </p>
          </div>

          <div className="feedback-box__action">
            <Button
              to={communityFeedbackData.ctaPath}
              variant="primary"
              size="lg"
              icon={<ArrowRight size={18} strokeWidth={1.75} />}
              iconPosition="right"
            >
              {communityFeedbackData.ctaLabel}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
