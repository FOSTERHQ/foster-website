import { LegalDocument } from '../../components/LegalDocument/LegalDocument';
import { termsOfServiceData } from '../../data/legalData';

export function TermsOfService() {
  return <LegalDocument document={termsOfServiceData} />;
}
