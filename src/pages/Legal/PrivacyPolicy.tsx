import { LegalDocument } from '../../components/LegalDocument/LegalDocument';
import { privacyPolicyData } from '../../data/legalData';

export function PrivacyPolicy() {
  return <LegalDocument document={privacyPolicyData} />;
}
