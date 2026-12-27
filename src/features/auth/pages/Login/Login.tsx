import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../../../../components/Button/Button';
import { AuthCard } from '../../components/AuthCard';
import { AuthDivider } from '../../components/AuthDivider';
import { AuthErrorMessage } from '../../components/AuthErrorMessage';
import { AuthFooter } from '../../components/AuthFooter';
import { AuthHeader } from '../../components/AuthHeader';
import { AuthInput } from '../../components/AuthInput';
import { AuthSuccessMessage } from '../../components/AuthSuccessMessage';
import { GoogleAuthButton } from '../../components/GoogleAuthButton';
import { PasswordInput } from '../../components/PasswordInput';
import { useAuth } from '../../hooks/useAuth';
import { ApiClientError } from '../../services/apiClient';
import { sanitizeReturnTo } from '../../utils/authRedirect';
import { validateEmailAddress } from '../../utils/authValidation';
import {
  appendDesktopHandoffQuery,
  parseDesktopHandoffParams,
} from '../../utils/desktopHandoff';
import '../../styles/auth.css';

export function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const {
    status,
    googleClientId,
    desktopHandoff,
    initializeSession,
    login,
    authenticateWithGoogle,
    clearError,
  } = useAuth();

  const activeHandoff = parseDesktopHandoffParams(location.search) ?? desktopHandoff;

  const [email, setEmail] = useState(() => searchParams.get('email') ?? '');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [submitError, setSubmitError] = useState<{
    code?: string;
    message: string;
    requestId?: string | null;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const reason = searchParams.get('reason');
  const verifiedNotice = searchParams.get('verified') === '1';
  const resetNotice = searchParams.get('reset') === '1';
  const nextDestination = sanitizeReturnTo(searchParams.get('next'));

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearError();
    setSubmitError(null);

    const emailErr = validateEmailAddress(email);
    const pwErr = !password ? 'Password is required.' : null;
    if (emailErr || pwErr) {
      setFieldErrors({
        email: emailErr ?? undefined,
        password: pwErr ?? undefined,
      });
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      const signedInUser = await login(email, password);
      if (!signedInUser.emailVerified) {
        void navigate(appendDesktopHandoffQuery('/auth/verify-email', activeHandoff), {
          replace: true,
        });
        return;
      }
      void navigate(appendDesktopHandoffQuery(nextDestination, activeHandoff), { replace: true });
    } catch (err) {
      if (err instanceof ApiClientError) {
        setSubmitError({
          code: err.code,
          message: err.message,
          requestId: err.requestId,
        });
      } else {
        setSubmitError({
          message: err instanceof Error ? err.message : 'Unable to sign in right now.',
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleCredential = async (idToken: string) => {
    clearError();
    setSubmitError(null);
    setSubmitting(true);
    try {
      const signedInUser = await authenticateWithGoogle(idToken, 'login');
      if (!signedInUser.emailVerified) {
        void navigate(appendDesktopHandoffQuery('/auth/verify-email', activeHandoff), {
          replace: true,
        });
        return;
      }
      void navigate(appendDesktopHandoffQuery(nextDestination, activeHandoff), { replace: true });
    } catch (err) {
      if (err instanceof ApiClientError) {
        setSubmitError({
          code: err.code,
          message: err.message,
          requestId: err.requestId,
        });
      } else {
        setSubmitError({
          message: err instanceof Error ? err.message : 'Google sign-in failed.',
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthCard>
      <AuthHeader
        eyebrow="FOSTER Account Portal"
        title="Sign in to FOSTER"
        subtitle={
          activeHandoff
            ? 'Authenticate in this browser portal to sign in automatically inside FOSTER Desktop.'
            : 'Access your FOSTER identity and prepare your workspace desktop sign-in.'
        }
      />

      {activeHandoff ? (
        <div className="foster-auth-desktop-banner" role="status">
          <p className="foster-auth-desktop-banner__title">FOSTER Desktop Sign-In</p>
          <p className="foster-auth-desktop-banner__text">
            Sign in with your FOSTER email or Google account to return directly to the desktop
            application.
          </p>
        </div>
      ) : null}

      {verifiedNotice ? (
        <AuthSuccessMessage
          title="Email verified"
          message="Your email address has been confirmed. Sign in with your password to continue."
        />
      ) : null}

      {resetNotice ? (
        <AuthSuccessMessage
          title="Password updated"
          message="Your password was reset cleanly. Sign in with your new credentials."
        />
      ) : null}

      {(reason === 'expired' || status === 'session-expired') && !submitError ? (
        <AuthErrorMessage
          title="Session expired"
          message="Your previous web session expired or was signed out. Sign in again to continue."
        />
      ) : null}

      {status === 'network-unavailable' ? (
        <div className="foster-auth-form">
          <AuthErrorMessage
            title="Authentication service unreachable"
            message="We could not reach FOSTER authentication services. Check your network connection before retrying."
          />
          <Button
            type="button"
            variant="secondary"
            size="md"
            fullWidth
            onClick={() => void initializeSession()}
          >
            Retry connection
          </Button>
        </div>
      ) : null}

      {submitError ? (
        <AuthErrorMessage
          title={
            submitError.code === 'EMAIL_NOT_VERIFIED'
              ? 'Email verification required'
              : submitError.code === 'GOOGLE_ACCOUNT_LINK_REQUIRED'
                ? 'Existing account found'
                : 'Sign-in could not be completed'
          }
          message={submitError.message}
          requestId={submitError.requestId}
        />
      ) : null}

      {submitError?.code === 'EMAIL_NOT_VERIFIED' ? (
        <div className="foster-auth-form__row">
          <Link
            to={appendDesktopHandoffQuery('/auth/verify-email', activeHandoff)}
            className="foster-auth-form__inline-link"
          >
            Open email verification screen
          </Link>
        </div>
      ) : null}

      <GoogleAuthButton
        mode="login"
        clientIdOverride={googleClientId}
        disabled={submitting}
        onCredential={handleGoogleCredential}
        onError={(msg) => setSubmitError({ message: msg })}
      />

      <AuthDivider />

      <form className="foster-auth-form" onSubmit={(e) => void handleSubmit(e)} noValidate>
        <AuthInput
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="name@company.com"
          value={email}
          error={fieldErrors.email}
          disabled={submitting}
          onChange={(e) => {
            setEmail(e.target.value);
            if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
          }}
        />

        <PasswordInput
          label="Password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          error={fieldErrors.password}
          disabled={submitting}
          onChange={(e) => {
            setPassword(e.target.value);
            if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: undefined }));
          }}
        />

        <div className="foster-auth-form__row">
          <Link
            to={appendDesktopHandoffQuery('/auth/forgot-password', activeHandoff)}
            className="foster-auth-form__inline-link"
          >
            Forgot password?
          </Link>
          <Link
            to={appendDesktopHandoffQuery('/auth/verify-email', activeHandoff)}
            className="foster-auth-form__inline-link"
          >
            Verify email
          </Link>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          fullWidth
          loading={submitting}
          icon={<ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />}
          iconPosition="right"
        >
          Sign In
        </Button>
      </form>

      <AuthFooter
        prompt="New to FOSTER?"
        linkLabel="Create an account"
        to={appendDesktopHandoffQuery('/auth/register', activeHandoff)}
      />
    </AuthCard>
  );
}
