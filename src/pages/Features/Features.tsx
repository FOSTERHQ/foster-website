import { ConnectedEcosystem } from './sections/ConnectedEcosystem/ConnectedEcosystem';
import { DirectCommunication } from './sections/DirectCommunication/DirectCommunication';
import { FeaturesCta } from './sections/FeaturesCta/FeaturesCta';
import { FeaturesHero } from './sections/FeaturesHero/FeaturesHero';
import { MeetingsFeatures } from './sections/MeetingsFeatures/MeetingsFeatures';
import { ProductivityFeatures } from './sections/ProductivityFeatures/ProductivityFeatures';
import { SecurityFeatures } from './sections/SecurityFeatures/SecurityFeatures';
import { TeamCollaboration } from './sections/TeamCollaboration/TeamCollaboration';
import './Features.css';

export function Features() {
  return (
    <div className="features-page">
      <FeaturesHero />
      <DirectCommunication />
      <TeamCollaboration />
      <MeetingsFeatures />
      <ProductivityFeatures />
      <SecurityFeatures />
      <ConnectedEcosystem />
      <FeaturesCta />
    </div>
  );
}
