import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '../../../../components/Button/Button';
import { AuthCard } from '../../components/AuthCard';
import { AuthErrorMessage } from '../../components/AuthErrorMessage';
import { AuthHeader } from '../../components/AuthHeader';
import { AuthLoadingState } from '../../components/AuthLoadingState';
import { useAuth } from '../../hooks/useAuth';
import { ApiClientError } from '../../services/apiClient';
import { sanitizeReturnTo } from '../../utils/authRedirect';
import {
  appendDesktopHandoffQuery,
  parseDesktopHandoffParams,
} from '../../utils/desktopHandoff';
import '../../styles/auth.css';

export function AuthCallback() {
  const location = useLocation();
  const navigate = useNavigate();
  const { desktopHandoff, authenticateWithGoogle, clearError } = useAuth();
  const activeHandoff = parseDesktopHandoffParams(location.search) ?? desktopHandoff;

  const processedRef = useRef(false);
  const [callbackState, setCallbackState] = useState<'processing' | 'failed'>('processing');
  const [errorInfo, setErrorInfo] = useState<{
    message: string;
    requestId?: string | null;
  } | null>(null);

  useEffect(() => {
    if (processedRef.current) return;

    const timer = window.setTimeout(() => {
      if (processedRef.current) return;
      processedRef.current = true;

      const search = new URLSearchParams(location.search);
      const hashParams = new URLSearchParams(location.hash.replace(/^#/, ''));

      const credential =
        hashParams.get('credential') ?? search.get('credential') ?? '';
      const oauthError = hashParams.get('error') ?? search.get('error');
      const safeDestination = sanitizeReturnTo(
        search.get('next') ?? hashParams.get('next'),
      );

      // Strip any credentials or callback query fragments from URL bar immediately.
      if (location.search || location.hash) {
        window.history.replaceState({}, document.title, location.pathname);
      }

      clearError();
      if (oauthError) {
        setErrorInfo({
          message: `Google authentication did not complete (${oauthError}).`,
        });
        setCallbackState('failed');
        return;
      }

      if (!credential.trim()) {
        setErrorInfo({
          message:
            'No Google identity credential was returned to complete sign-in.',
        });
        setCallbackState('failed');
        return;
      }

      void authenticateWithGoogle(credential.trim(), 'auto')
        .then((user) => {
          if (!user.emailVerified) {
            void navigate(appendDesktopHandoffQuery('/auth/verify-email', activeHandoff), {
              replace: true,
            });
            return;
          }
          void navigate(appendDesktopHandoffQuery(safeDestination, activeHandoff), {
            replace: true,
          });
        })
        .catch((err) => {
          if (err instanceof ApiClientError) {
            setErrorInfo({
              message: err.message,
              requestId: err.requestId,
            });
          } else {
            setErrorInfo({
              message:
                err instanceof Error
                  ? err.message
                  : 'Unable to verify Google identity credential.',
            });
          }
          setCallbackState('failed');
        });
    }, 0);

    return () => window.clearTimeout(timer);
  }, [
    activeHandoff,
    authenticateWithGoogle,
    clearError,
    location.hash,
    location.pathname,
    location.search,
    navigate,
  ]);

  if (callbackState === 'processing') {
    return (
      <AuthLoadingState
        title="Completing Google authentication"
        description="Validating your Google identity credential securely with FOSTER servers."
      />
    );
  }

  return (
    <AuthCard>
      <AuthHeader
        eyebrow="Authentication Callback"
        title="Sign-in could not finish"
        subtitle="Return to the login screen to try again with Google or your email credentials."
      />

      {errorInfo ? (
        <AuthErrorMessage
          title="Callback verification failed"
          message={errorInfo.message}
          requestId={errorInfo.requestId}
        />
      ) : null}

      <div className="foster-auth-form">
        <Button to="/auth/login" variant="primary" fullWidth>
          Return to Sign In
        </Button>
        <Link to="/" className="foster-auth-form__inline-link">
          Back to FOSTER website
        </Link>
      </div>
    </AuthCard>
  );
}
