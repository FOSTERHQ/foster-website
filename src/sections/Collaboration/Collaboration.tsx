import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { animateStaggeredReveal } from '../../animations/animationUtils';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { TextMotion } from '../../components/TextMotion/TextMotion';
import { siteConfig } from '../../constants/siteConfig';
import { collaborationIntro } from './collaborationData';
import type { StudioProjectId, StudioTeamId } from './collaborationData';
import { CollaborationActivity } from './components/CollaborationActivity/CollaborationActivity';
import { ProjectOverview } from './components/ProjectOverview/ProjectOverview';
import { TeamDirectory } from './components/TeamDirectory/TeamDirectory';
import { WorkspacePreview } from './components/WorkspacePreview/WorkspacePreview';
import './Collaboration.css';

export function Collaboration() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedTeamId, setSelectedTeamId] =
    useState<StudioTeamId>('product-design');
  const [selectedProjectId, setSelectedProjectId] =
    useState<StudioProjectId>('website-redesign');

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-collab-reveal]', root);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="collaboration"
      className="collaboration-section surface-subtle"
      aria-labelledby="collaboration-heading"
    >
      <Container className="collaboration-section__inner">
        <header className="collaboration-intro">
          <div className="collaboration-intro__heading">
            <SectionHeading
              id="collaboration-heading"
              eyebrow={collaborationIntro.eyebrow}
              title={collaborationIntro.title}
              description={collaborationIntro.description}
            />
          </div>

          <div className="collaboration-intro__aside">
            <TextMotion
              as="p"
              variant="paragraph"
              delay={0.14}
              className="collaboration-intro__note"
            >
              Designed for individuals, startups, and multi-team organizations
              building together in one connected desktop environment.
            </TextMotion>
            <div data-collab-reveal>
              <Button
                to={siteConfig.routes.products}
                variant="outline"
                size="md"
                icon={<ArrowRight size={16} strokeWidth={1.75} />}
                iconPosition="right"
              >
                Explore FOSTER Workspaces
              </Button>
            </div>
          </div>
        </header>

        <WorkspacePreview
          selectedTeamId={selectedTeamId}
          onSelectTeam={setSelectedTeamId}
          selectedProjectId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
        />

        <TeamDirectory
          selectedTeamId={selectedTeamId}
          onSelectTeam={setSelectedTeamId}
        />

        <ProjectOverview
          selectedProjectId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
        />

        <CollaborationActivity />
      </Container>
    </section>
  );
}
