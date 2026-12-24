import { DownloadBenefits } from './sections/DownloadBenefits/DownloadBenefits';
import { DownloadCta } from './sections/DownloadCta/DownloadCta';
import { DownloadFaq } from './sections/DownloadFaq/DownloadFaq';
import { DownloadHero } from './sections/DownloadHero/DownloadHero';
import { DownloadOnboarding } from './sections/DownloadOnboarding/DownloadOnboarding';
import { DownloadPlatforms } from './sections/DownloadPlatforms/DownloadPlatforms';
import { DownloadPreview } from './sections/DownloadPreview/DownloadPreview';
import './Download.css';

export function Download() {
  return (
    <div className="download-page">
      <DownloadHero />
      <DownloadPlatforms />
      <DownloadPreview />
      <DownloadBenefits />
      <DownloadOnboarding />
      <DownloadFaq />
      <DownloadCta />
    </div>
  );
}
