import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../../../../components/Button/Button';
import { siteConfig } from '../../../../constants/siteConfig';
import { AuthCard } from '../../components/AuthCard';
import { AuthDivider } from '../../components/AuthDivider';
import { AuthErrorMessage } from '../../components/AuthErrorMessage';
import { AuthFooter } from '../../components/AuthFooter';
import { AuthHeader } from '../../components/AuthHeader';
import { AuthInput } from '../../components/AuthInput';
import { GoogleAuthButton } from '../../components/GoogleAuthButton';
import { PasswordInput } from '../../components/PasswordInput';
import { useAuth } from '../../hooks/useAuth';
import { ApiClientError } from '../../services/apiClient';
import {
  evaluatePasswordRules,
  validateDisplayName,
  validateEmailAddress,
  validatePasswordPolicy,
} from '../../utils/authValidation';
import {
  appendDesktopHandoffQuery,
  parseDesktopHandoffParams,
} from '../../utils/desktopHandoff';
import '../../styles/auth.css';

interface RegisterFieldErrors {
  displayName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  consent?: string;
}

export function Register() {
  const location = useLocation();
  const navigate = useNavigate();
  const { googleClientId, desktopHandoff, register, authenticateWithGoogle, clearError } =
    useAuth();
  const activeHandoff = parseDesktopHandoffParams(location.search) ?? desktopHandoff;

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<RegisterFieldErrors>({});
  const [submitError, setSubmitError] = useState<{
    message: string;
    requestId?: string | null;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const passwordChecks = evaluatePasswordRules(password);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearError();
    setSubmitError(null);

    const nameErr = validateDisplayName(displayName);
    const emailErr = validateEmailAddress(email);
    const pwErr = validatePasswordPolicy(password);
    const confirmErr =
      !confirmPassword
        ? 'Confirm your password.'
        : confirmPassword !== password
          ? 'Passwords do not match.'
          : null;
    const consentErr = !acceptedTerms
      ? 'You must agree to the Terms of Service and Privacy Policy.'
      : null;

    if (nameErr || emailErr || pwErr || confirmErr || consentErr) {
      setFieldErrors({
        displayName: nameErr ?? undefined,
        email: emailErr ?? undefined,
        password: pwErr ?? undefined,
        confirmPassword: confirmErr ?? undefined,
        consent: consentErr ?? undefined,
      });
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      await register({
        displayName: displayName.trim(),
        email: email.trim(),
        password,
      });
      void navigate(appendDesktopHandoffQuery('/auth/verify-email', activeHandoff), {
        replace: true,
      });
    } catch (err) {
      if (err instanceof ApiClientError) {
        setSubmitError({
          message: err.message,
          requestId: err.requestId,
        });
      } else {
        setSubmitError({
          message: err instanceof Error ? err.message : 'Unable to create your account.',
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
      const signedInUser = await authenticateWithGoogle(idToken, 'register');
      if (!signedInUser.emailVerified) {
        void navigate(appendDesktopHandoffQuery('/auth/verify-email', activeHandoff), {
          replace: true,
        });
        return;
      }
      void navigate(appendDesktopHandoffQuery('/auth/authenticated', activeHandoff), {
        replace: true,
      });
    } catch (err) {
      if (err instanceof ApiClientError) {
        setSubmitError({
          message: err.message,
          requestId: err.requestId,
        });
      } else {
        setSubmitError({
          message: err instanceof Error ? err.message : 'Google signup failed.',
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
        title="Create your FOSTER account"
        subtitle="Set up your account credentials before signing in on FOSTER Desktop."
      />

      {activeHandoff ? (
        <div className="foster-auth-desktop-banner" role="status">
          <p className="foster-auth-desktop-banner__title">FOSTER Desktop Sign-Up</p>
          <p className="foster-auth-desktop-banner__text">
            Complete registration and verification here to unlock FOSTER Desktop.
          </p>
        </div>
      ) : null}

      {submitError ? (
        <AuthErrorMessage
          title="Registration could not be completed"
          message={submitError.message}
          requestId={submitError.requestId}
        />
      ) : null}

      <GoogleAuthButton
        mode="register"
        clientIdOverride={googleClientId}
        disabled={submitting}
        onCredential={handleGoogleCredential}
        onError={(msg) => setSubmitError({ message: msg })}
      />

      <AuthDivider />

      <form className="foster-auth-form" onSubmit={(e) => void handleSubmit(e)} noValidate>
        <AuthInput
          label="Full name"
          type="text"
          autoComplete="name"
          placeholder="Amira Lin"
          value={displayName}
          error={fieldErrors.displayName}
          disabled={submitting}
          onChange={(e) => {
            setDisplayName(e.target.value);
            if (fieldErrors.displayName) {
              setFieldErrors((prev) => ({ ...prev, displayName: undefined }));
            }
          }}
        />

        <AuthInput
          label="Work or personal email"
          type="email"
          autoComplete="email"
          placeholder="name@company.com"
          value={email}
          error={fieldErrors.email}
          disabled={submitting}
          onChange={(e) => {
            setEmail(e.target.value);
            if (fieldErrors.email) {
              setFieldErrors((prev) => ({ ...prev, email: undefined }));
            }
          }}
        />

        <PasswordInput
          label="Password"
          autoComplete="new-password"
          placeholder="Create a 12+ character passphrase"
          value={password}
          error={fieldErrors.password}
          disabled={submitting}
          onChange={(e) => {
            setPassword(e.target.value);
            if (fieldErrors.password) {
              setFieldErrors((prev) => ({ ...prev, password: undefined }));
            }
          }}
        />

        <div className="foster-auth-rules" aria-label="Password requirements">
          {passwordChecks.map((rule) => (
            <div
              key={rule.id}
              className={['foster-auth-rules__item', rule.met ? 'is-met' : '']
                .filter(Boolean)
                .join(' ')}
            >
              <span className="foster-auth-rules__dot" aria-hidden="true" />
              <span>{rule.label}</span>
            </div>
          ))}
        </div>

        <PasswordInput
          label="Confirm password"
          autoComplete="new-password"
          placeholder="Re-enter your password"
          value={confirmPassword}
          error={fieldErrors.confirmPassword}
          disabled={submitting}
          onChange={(e) => {
            setConfirmPassword(e.target.value);
            if (fieldErrors.confirmPassword) {
              setFieldErrors((prev) => ({ ...prev, confirmPassword: undefined }));
            }
          }}
        />

        <div>
          <label className="foster-auth-consent">
            <input
              type="checkbox"
              className="foster-auth-consent__checkbox"
              checked={acceptedTerms}
              disabled={submitting}
              onChange={(e) => {
                setAcceptedTerms(e.target.checked);
                if (fieldErrors.consent) {
                  setFieldErrors((prev) => ({ ...prev, consent: undefined }));
                }
              }}
            />
            <span>
              I agree to the{' '}
              <Link
                to={siteConfig.routes.termsOfService}
                className="foster-auth-form__inline-link"
              >
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link
                to={siteConfig.routes.privacyPolicy}
                className="foster-auth-form__inline-link"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {fieldErrors.consent ? (
            <p className="foster-auth-field__error" role="alert">
              <span>{fieldErrors.consent}</span>
            </p>
          ) : null}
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
          Create Account
        </Button>
      </form>

      <AuthFooter
        prompt="Already have an account?"
        linkLabel="Sign in"
        to={appendDesktopHandoffQuery('/auth/login', activeHandoff)}
      />
    </AuthCard>
  );
}
