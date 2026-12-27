import { Mail } from 'lucide-react';
import { maskEmailAddress } from '../../utils/authValidation';
import './VerificationNotice.css';

export interface VerificationNoticeProps {
  email?: string | null;
}

export function VerificationNotice({ email }: VerificationNoticeProps) {
  const masked = email ? maskEmailAddress(email) : null;

  return (
    <div className="foster-verify-notice">
      <div className="foster-verify-notice__icon" aria-hidden="true">
        <Mail size={18} strokeWidth={1.75} />
      </div>
      <div className="foster-verify-notice__copy">
        <p className="foster-verify-notice__title">Verify your email address</p>
        <p className="foster-verify-notice__desc">
          {masked ? (
            <>
              We sent a single-use verification token to <strong>{masked}</strong>. Enter the
              token below or follow the verification link from your inbox to activate your FOSTER
              account.
            </>
          ) : (
            <>
              Enter the single-use verification token sent to your email address or request a fresh
              verification email below.
            </>
          )}
        </p>
      </div>
    </div>
  );
}
