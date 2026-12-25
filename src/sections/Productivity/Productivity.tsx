import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { animateStaggeredReveal } from '../../animations/animationUtils';
import { Button } from '../../components/Button/Button';
import { Container } from '../../components/Container/Container';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { TextMotion } from '../../components/TextMotion/TextMotion';
import { siteConfig } from '../../constants/siteConfig';
import {
  initialNotifications,
  productivityIntro,
} from './productivityData';
import type { StudioProductivityProjectId } from './productivityData';
import { FileExplorerPreview } from './components/FileExplorerPreview/FileExplorerPreview';
import { NotificationCenter } from './components/NotificationCenter/NotificationCenter';
import { ProductivityDashboard } from './components/ProductivityDashboard/ProductivityDashboard';
import { ProjectProgress } from './components/ProjectProgress/ProjectProgress';
import { TaskPreview } from './components/TaskPreview/TaskPreview';
import { WorkflowPreview } from './components/WorkflowPreview/WorkflowPreview';
import './Productivity.css';

export function Productivity() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedProjectId, setSelectedProjectId] =
    useState<StudioProductivityProjectId>('website-redesign');
  const [readIds, setReadIds] = useState<Set<string>>(
    () =>
      new Set(
        initialNotifications
          .filter((item) => item.initiallyRead)
          .map((item) => item.id),
      ),
  );

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    return animateStaggeredReveal(root, '[data-prod-reveal]', root);
  }, []);

  const handleToggleNotificationRead = useCallback((id: string) => {
    setReadIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handleMarkAllRead = useCallback(() => {
    setReadIds(new Set(initialNotifications.map((item) => item.id)));
  }, []);

  return (
    <section
      ref={sectionRef}
      id="productivity"
      className="productivity-section surface-subtle"
      aria-labelledby="productivity-heading"
    >
      <Container className="productivity-section__inner">
        <header className="productivity-intro">
          <div className="productivity-intro__heading">
            <SectionHeading
              id="productivity-heading"
              eyebrow={productivityIntro.eyebrow}
              title={productivityIntro.title}
              description={productivityIntro.description}
            />
          </div>

          <div className="productivity-intro__aside">
            <TextMotion
              as="p"
              variant="paragraph"
              delay={0.14}
              className="productivity-intro__note"
            >
              {productivityIntro.asideNote}
            </TextMotion>
            <div data-prod-reveal>
              <Button
                to={siteConfig.routes.products}
                variant="outline"
                size="md"
                icon={<ArrowRight size={16} strokeWidth={1.75} />}
                iconPosition="right"
              >
                Explore FOSTER Productivity
              </Button>
            </div>
          </div>
        </header>

        <ProductivityDashboard
          selectedProjectId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
          readIds={readIds}
          onToggleNotificationRead={handleToggleNotificationRead}
        />

        <TaskPreview />

        <ProjectProgress
          selectedProjectId={selectedProjectId}
          onSelectProject={setSelectedProjectId}
        />

        <FileExplorerPreview />

        <NotificationCenter
          readIds={readIds}
          onToggleRead={handleToggleNotificationRead}
          onMarkAllRead={handleMarkAllRead}
        />

        <WorkflowPreview />
      </Container>
    </section>
  );
}
