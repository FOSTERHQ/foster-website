import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '../../../../components/Button/Button';
import { AuthCard } from '../../components/AuthCard';
import { AuthErrorMessage } from '../../components/AuthErrorMessage';
import { AuthFooter } from '../../components/AuthFooter';
import { AuthHeader } from '../../components/AuthHeader';
import { AuthInput } from '../../components/AuthInput';
import { AuthSuccessMessage } from '../../components/AuthSuccessMessage';
import { PasswordInput } from '../../components/PasswordInput';
import { useAuth } from '../../hooks/useAuth';
import { ApiClientError } from '../../services/apiClient';
import { evaluatePasswordRules, validatePasswordPolicy } from '../../utils/authValidation';
import {
  appendDesktopHandoffQuery,
  parseDesktopHandoffParams,
} from '../../utils/desktopHandoff';
import '../../styles/auth.css';

interface ResetFieldErrors {
  token?: string;
  password?: string;
  confirmPassword?: string;
}

export function ResetPassword() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { desktopHandoff, resetPassword, clearError } = useAuth();
  const activeHandoff = parseDesktopHandoffParams(location.search) ?? desktopHandoff;

  const [token, setToken] = useState(() => searchParams.get('token') ?? '');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState<ResetFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<{
    code?: string;
    message: string;
    requestId?: string | null;
  } | null>(null);

  const rules = evaluatePasswordRules(newPassword);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    clearError();
    setSubmitError(null);

    const cleanedToken = token.trim();
    const tokenErr =
      cleanedToken.length < 16
        ? 'Enter the valid single-use reset token from your email.'
        : null;
    const pwErr = validatePasswordPolicy(newPassword);
    const confirmErr =
      !confirmPassword
        ? 'Confirm your new password.'
        : confirmPassword !== newPassword
          ? 'Passwords do not match.'
          : null;

    if (tokenErr || pwErr || confirmErr) {
      setFieldErrors({
        token: tokenErr ?? undefined,
        password: pwErr ?? undefined,
        confirmPassword: confirmErr ?? undefined,
      });
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    try {
      const outcome = await resetPassword(cleanedToken, newPassword);
      setSuccessMessage(outcome.message);
      window.setTimeout(() => {
        void navigate(appendDesktopHandoffQuery('/auth/login?reset=1', activeHandoff), {
          replace: true,
        });
      }, 900);
    } catch (err) {
      if (err instanceof ApiClientError) {
        setSubmitError({
          code: err.code,
          message: err.message,
          requestId: err.requestId,
        });
      } else {
        setSubmitError({
          message: err instanceof Error ? err.message : 'Unable to reset password.',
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
        title="Set a new password"
        subtitle="Choose a strong passphrase matching FOSTER security requirements. Active sessions will be signed out."
      />

      {successMessage ? (
        <div className="foster-auth-form">
          <AuthSuccessMessage title="Password reset complete" message={successMessage} />
          <Button
            type="button"
            variant="primary"
            fullWidth
            onClick={() => void navigate('/auth/login?reset=1', { replace: true })}
          >
            Continue to Sign In
          </Button>
        </div>
      ) : (
        <>
          {submitError ? (
            <AuthErrorMessage
              title={
                submitError.code === 'RESET_TOKEN_INVALID'
                  ? 'Reset token invalid or expired'
                  : 'Password reset failed'
              }
              message={submitError.message}
              requestId={submitError.requestId}
            />
          ) : null}

          <form className="foster-auth-form" onSubmit={(e) => void handleSubmit(e)} noValidate>
            <AuthInput
              label="Password reset token"
              type="text"
              placeholder="Paste single-use reset token from your email..."
              value={token}
              error={fieldErrors.token}
              disabled={submitting}
              onChange={(e) => {
                setToken(e.target.value);
                if (fieldErrors.token) {
                  setFieldErrors((prev) => ({ ...prev, token: undefined }));
                }
              }}
            />

            <PasswordInput
              label="New password"
              autoComplete="new-password"
              placeholder="Enter 12+ character passphrase"
              value={newPassword}
              error={fieldErrors.password}
              disabled={submitting}
              onChange={(e) => {
                setNewPassword(e.target.value);
                if (fieldErrors.password) {
                  setFieldErrors((prev) => ({ ...prev, password: undefined }));
                }
              }}
            />

            <div className="foster-auth-rules" aria-label="Password requirements">
              {rules.map((rule) => (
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
              label="Confirm new password"
              autoComplete="new-password"
              placeholder="Re-enter your new password"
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

            <Button
              type="submit"
              variant="primary"
              fullWidth
              loading={submitting}
              icon={<ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />}
              iconPosition="right"
            >
              Update Password
            </Button>
          </form>
        </>
      )}

      <div className="foster-auth-form__row">
        <Link
          to={appendDesktopHandoffQuery('/auth/forgot-password', activeHandoff)}
          className="foster-auth-form__inline-link"
        >
          Request a new reset token
        </Link>
        <Link
          to={appendDesktopHandoffQuery('/auth/login', activeHandoff)}
          className="foster-auth-form__inline-link"
        >
          Back to Sign In
        </Link>
      </div>

      <AuthFooter
        prompt="Ready to access your account?"
        linkLabel="Sign in"
        to={appendDesktopHandoffQuery('/auth/login', activeHandoff)}
      />
    </AuthCard>
  );
}
