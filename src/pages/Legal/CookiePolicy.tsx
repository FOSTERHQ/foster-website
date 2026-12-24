import { LegalDocument } from '../../components/LegalDocument/LegalDocument';
import { cookiePolicyData } from '../../data/legalData';

export function CookiePolicy() {
  return <LegalDocument document={cookiePolicyData} />;
}
