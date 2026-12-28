import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ExternalLink, RefreshCw } from 'lucide-react';
import { Button } from '../../../../components/Button/Button';
import { AuthCard } from '../../components/AuthCard';
import { AuthErrorMessage } from '../../components/AuthErrorMessage';
import { AuthFooter } from '../../components/AuthFooter';
import { AuthHeader } from '../../components/AuthHeader';
import { AuthInput } from '../../components/AuthInput';
import { AuthSuccessMessage } from '../../components/AuthSuccessMessage';
import { VerificationNotice } from '../../components/VerificationNotice';
import { useAuth } from '../../hooks/useAuth';
import { ApiClientError } from '../../services/apiClient';
import { validateEmailAddress } from '../../utils/authValidation';
import {
  appendDesktopHandoffQuery,
  parseDesktopHandoffParams,
} from '../../utils/desktopHandoff';
import '../../styles/auth.css';

const DEFAULT_RESEND_COOLDOWN_SECONDS = 60;

export function VerifyEmail() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { pendingEmail, user, desktopHandoff, verifyEmail, resendVerification, clearError } =
    useAuth();
  const activeHandoff = parseDesktopHandoffParams(location.search) ?? desktopHandoff;

  const initialQueryToken = searchParams.get('token') ?? '';
  const [tokenInput, setTokenInput] = useState(initialQueryToken);
  const activeEmail = pendingEmail ?? user?.email ?? null;
  const [resendEmailInput, setResendEmailInput] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);
  const [verifiedMessage, setVerifiedMessage] = useState<string | null>(null);
  const [resendSuccess, setResendSuccess] = useState<string | null>(null);
  const [errorState, setErrorState] = useState<{
    code?: string;
    message: string;
    requestId?: string | null;
  } | null>(null);

  const autoVerifiedRef = useRef(false);

  useEffect(() => {
    if (cooldownSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setCooldownSeconds((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownSeconds]);

  const runTokenVerification = useCallback(
    async (rawToken: string) => {
      clearError();
      setErrorState(null);
      setVerifiedMessage(null);

      const cleaned = rawToken.trim();
      if (cleaned.length < 16) {
        setErrorState({ message: 'Enter the full verification token from your email.' });
        return;
      }

      setVerifying(true);
      try {
        const result = await verifyEmail(cleaned);
        setVerifiedMessage(result.message);
      } catch (err) {
        if (err instanceof ApiClientError) {
          setErrorState({
            code: err.code,
            message: err.message,
            requestId: err.requestId,
          });
        } else {
          setErrorState({
            message: err instanceof Error ? err.message : 'Unable to verify email token.',
          });
        }
      } finally {
        setVerifying(false);
      }
    },
    [clearError, verifyEmail],
  );

  useEffect(() => {
    if (!initialQueryToken || autoVerifiedRef.current) return;
    const timer = window.setTimeout(() => {
      if (autoVerifiedRef.current) return;
      autoVerifiedRef.current = true;
      void runTokenVerification(initialQueryToken);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [initialQueryToken, runTokenVerification]);

  const handleVerifySubmit = (e: FormEvent) => {
    e.preventDefault();
    void runTokenVerification(tokenInput);
  };

  const handleResend = async () => {
    clearError();
    setErrorState(null);
    setResendSuccess(null);

    const targetEmail = (resendEmailInput.trim() || activeEmail || '').trim();
    const emailErr = validateEmailAddress(targetEmail);
    if (emailErr) {
      setErrorState({ message: emailErr });
      return;
    }

    setResending(true);
    try {
      const outcome = await resendVerification(targetEmail);
      setResendSuccess(outcome.message);
      setCooldownSeconds(DEFAULT_RESEND_COOLDOWN_SECONDS);
    } catch (err) {
      if (err instanceof ApiClientError) {
        if (err.retryAfterSeconds) {
          setCooldownSeconds(err.retryAfterSeconds);
        }
        setErrorState({
          code: err.code,
          message: err.message,
          requestId: err.requestId,
        });
      } else {
        setErrorState({
          message: err instanceof Error ? err.message : 'Unable to resend verification email.',
        });
      }
    } finally {
      setResending(false);
    }
  };

  const isAlreadyVerifiedError = errorState?.code === 'EMAIL_ALREADY_VERIFIED';
  const isLocalDevelopmentHost =
    typeof window !== 'undefined' &&
    (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost');

  return (
    <AuthCard>
      <AuthHeader
        eyebrow="Email Verification"
        title="Verify your FOSTER account"
        subtitle="Confirm your email address before signing in."
      />

      <VerificationNotice email={activeEmail} />

      {isLocalDevelopmentHost && !verifiedMessage && !isAlreadyVerifiedError ? (
        <div className="foster-auth-local-inbox" role="note">
          <div className="foster-auth-local-inbox__copy">
            <p className="foster-auth-local-inbox__title">Local Development Inbox</p>
            <p className="foster-auth-local-inbox__desc">
              Local development routes outbound emails to Mailpit instead of an external inbox.
            </p>
          </div>
          <a
            href="http://127.0.0.1:8025"
            target="_blank"
            rel="noopener noreferrer"
            className="foster-auth-local-inbox__link"
          >
            <span>Open Mailpit</span>
            <ExternalLink size={12} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      ) : null}

      {verifiedMessage || isAlreadyVerifiedError ? (
        <div className="foster-auth-form">
          <AuthSuccessMessage
            title="Email verified"
            message={
              verifiedMessage ??
              'Your email address is already verified. You can sign in now.'
            }
          />
          <Button
            type="button"
            variant="primary"
            fullWidth
            onClick={() =>
              void navigate(appendDesktopHandoffQuery('/auth/login?verified=1', activeHandoff))
            }
          >
            Continue to Sign In
          </Button>
        </div>
      ) : (
        <>
          {resendSuccess ? (
            <AuthSuccessMessage title="Verification email requested" message={resendSuccess} />
          ) : null}

          {errorState ? (
            <AuthErrorMessage
              title={
                errorState.code === 'VERIFICATION_TOKEN_EXPIRED'
                  ? 'Verification token expired'
                  : errorState.code === 'VERIFICATION_TOKEN_USED'
                    ? 'Token already used'
                    : 'Verification issue'
              }
              message={errorState.message}
              requestId={errorState.requestId}
            />
          ) : null}

          <form className="foster-auth-form" onSubmit={handleVerifySubmit} noValidate>
            <AuthInput
              label="Verification token"
              type="text"
              placeholder="Paste verification token from your email..."
              value={tokenInput}
              disabled={verifying}
              onChange={(e) => setTokenInput(e.target.value)}
            />

            <Button type="submit" variant="primary" fullWidth loading={verifying}>
              Verify Email
            </Button>
          </form>

          <div className="foster-auth-form">
            {!activeEmail ? (
              <AuthInput
                label="Resend verification to email"
                type="email"
                autoComplete="email"
                placeholder="name@company.com"
                value={resendEmailInput}
                disabled={resending}
                onChange={(e) => setResendEmailInput(e.target.value)}
              />
            ) : null}

            <Button
              type="button"
              variant="secondary"
              fullWidth
              loading={resending}
              disabled={cooldownSeconds > 0}
              icon={<RefreshCw size={14} strokeWidth={1.75} aria-hidden="true" />}
              onClick={() => void handleResend()}
            >
              {cooldownSeconds > 0
                ? `Resend available in ${cooldownSeconds}s`
                : 'Resend Verification Email'}
            </Button>
          </div>
        </>
      )}

      <div className="foster-auth-form__row">
        <Link
          to={appendDesktopHandoffQuery('/auth/login', activeHandoff)}
          className="foster-auth-form__inline-link"
        >
          Back to Sign In
        </Link>
        <Link
          to={appendDesktopHandoffQuery('/auth/register', activeHandoff)}
          className="foster-auth-form__inline-link"
        >
          Register a different email
        </Link>
      </div>

      <AuthFooter
        prompt="Already verified?"
        linkLabel="Sign in"
        to={appendDesktopHandoffQuery('/auth/login', activeHandoff)}
      />
    </AuthCard>
  );
}
