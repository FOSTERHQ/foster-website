import { useState, type FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../../../../components/Button/Button';
import { AuthCard } from '../../components/AuthCard';
import { AuthErrorMessage } from '../../components/AuthErrorMessage';
import { AuthFooter } from '../../components/AuthFooter';
import { AuthHeader } from '../../components/AuthHeader';
import { AuthInput } from '../../components/AuthInput';
import { AuthSuccessMessage } from '../../components/AuthSuccessMessage';
import { useAuth } from '../../hooks/useAuth';
import { ApiClientError } from '../../services/apiClient';
import { validateEmailAddress } from '../../utils/authValidation';
import {
  appendDesktopHandoffQuery,
  parseDesktopHandoffParams,
} from '../../utils/desktopHandoff';
import '../../styles/auth.css';

export function ForgotPassword() {
  const location = useLocation();
  const { desktopHandoff, forgotPassword, clearError } = useAuth();
  const activeHandoff = parseDesktopHandoffParams(location.search) ?? desktopHandoff;

  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<{
    message: string;
    requestId?: string | null;
  } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearError();
    setSubmitError(null);
    setSubmittedMessage(null);

    const validation = validateEmailAddress(email);
    if (validation) {
      setEmailError(validation);
      return;
    }

    setEmailError(null);
    setSubmitting(true);
    try {
      const outcome = await forgotPassword(email.trim());
      setSubmittedMessage(outcome.message);
    } catch (err) {
      if (err instanceof ApiClientError) {
        setSubmitError({
          message: err.message,
          requestId: err.requestId,
        });
      } else {
        setSubmitError({
          message:
            err instanceof Error
              ? err.message
              : 'Unable to submit password reset request.',
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthCard>
      <AuthHeader
        eyebrow="Account Recovery"
        title="Reset your password"
        subtitle="Enter your email address and we will send single-use recovery instructions if a matching account exists."
      />

      {submittedMessage ? (
        <div className="foster-auth-form">
          <AuthSuccessMessage title="Recovery instructions sent" message={submittedMessage} />
          <p className="foster-auth-meta-note">
            Already received a recovery token?{' '}
            <Link
              to={appendDesktopHandoffQuery('/auth/reset-password', activeHandoff)}
              className="foster-auth-form__inline-link"
            >
              Enter your reset token
            </Link>
            .
          </p>
        </div>
      ) : null}

      {submitError ? (
        <AuthErrorMessage
          title="Request failed"
          message={submitError.message}
          requestId={submitError.requestId}
        />
      ) : null}

      <form className="foster-auth-form" onSubmit={(e) => void handleSubmit(e)} noValidate>
        <AuthInput
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="name@company.com"
          value={email}
          error={emailError}
          disabled={submitting}
          onChange={(e) => {
            setEmail(e.target.value);
            if (emailError) setEmailError(null);
          }}
        />

        <Button
          type="submit"
          variant="primary"
          fullWidth
          loading={submitting}
          icon={<ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />}
          iconPosition="right"
        >
          Send Reset Instructions
        </Button>
      </form>

      <AuthFooter
        prompt="Remembered your password?"
        linkLabel="Back to Sign In"
        to={appendDesktopHandoffQuery('/auth/login', activeHandoff)}
      />
    </AuthCard>
  );
}
