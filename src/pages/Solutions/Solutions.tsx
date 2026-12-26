import { BusinessSolutions } from './sections/BusinessSolutions/BusinessSolutions';
import { EnterpriseSolutions } from './sections/EnterpriseSolutions/EnterpriseSolutions';
import { IndividualSolutions } from './sections/IndividualSolutions/IndividualSolutions';
import { SmallTeamSolutions } from './sections/SmallTeamSolutions/SmallTeamSolutions';
import { SolutionsCta } from './sections/SolutionsCta/SolutionsCta';
import { SolutionsEcosystem } from './sections/SolutionsEcosystem/SolutionsEcosystem';
import { SolutionsHero } from './sections/SolutionsHero/SolutionsHero';
import { SolutionsOverview } from './sections/SolutionsOverview/SolutionsOverview';
import { StartupSolutions } from './sections/StartupSolutions/StartupSolutions';
import './Solutions.css';

export function Solutions() {
  return (
    <div className="solutions-page">
      <SolutionsHero />
      <SolutionsOverview />
      <IndividualSolutions />
      <StartupSolutions />
      <SmallTeamSolutions />
      <BusinessSolutions />
      <EnterpriseSolutions />
      <SolutionsEcosystem />
      <SolutionsCta />
    </div>
  );
}
