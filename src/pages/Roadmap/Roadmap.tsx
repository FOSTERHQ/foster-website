import { CommunityFeedback } from './sections/CommunityFeedback/CommunityFeedback';
import { DevelopmentPrinciples } from './sections/DevelopmentPrinciples/DevelopmentPrinciples';
import { PlatformEvolution } from './sections/PlatformEvolution/PlatformEvolution';
import { ProductVision } from './sections/ProductVision/ProductVision';
import { RoadmapCta } from './sections/RoadmapCta/RoadmapCta';
import { RoadmapHero } from './sections/RoadmapHero/RoadmapHero';
import { RoadmapTimeline } from './sections/RoadmapTimeline/RoadmapTimeline';
import './Roadmap.css';

export function Roadmap() {
  return (
    <div className="roadmap-page">
      <RoadmapHero />
      <ProductVision />
      <RoadmapTimeline />
      <DevelopmentPrinciples />
      <PlatformEvolution />
      <CommunityFeedback />
      <RoadmapCta />
    </div>
  );
}
