import { AboutCta } from './sections/AboutCta/AboutCta';
import { AboutEcosystem } from './sections/AboutEcosystem/AboutEcosystem';
import { AboutHero } from './sections/AboutHero/AboutHero';
import { AboutMission } from './sections/AboutMission/AboutMission';
import { AboutPrinciples } from './sections/AboutPrinciples/AboutPrinciples';
import { AboutStory } from './sections/AboutStory/AboutStory';
import { AboutVision } from './sections/AboutVision/AboutVision';
import './About.css';

export function About() {
  return (
    <div className="about-page">
      <AboutHero />
      <AboutStory />
      <AboutMission />
      <AboutVision />
      <AboutPrinciples />
      <AboutEcosystem />
      <AboutCta />
    </div>
  );
}
