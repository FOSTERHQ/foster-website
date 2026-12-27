import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthErrorMessage } from '../components/AuthErrorMessage';
import { AuthLoadingState } from '../components/AuthLoadingState';
import { AuthCard } from '../components/AuthCard';
import { Button } from '../../../components/Button/Button';
import { useAuth } from '../hooks/useAuth';
import { sanitizeReturnTo } from '../utils/authRedirect';

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { status, user, errorMessage, lastRequestId, initializeSession } = useAuth();
  const location = useLocation();

  if (status === 'initializing' || status === 'authenticating') {
    return (
      <AuthLoadingState
        title="Verifying your FOSTER session"
        description="Checking your current account credentials."
      />
    );
  }

  if (status === 'network-unavailable') {
    return (
      <AuthCard>
        <AuthErrorMessage
          title="Connection temporarily unavailable"
          message={
            errorMessage ??
            'FOSTER could not reach authentication services to confirm your session.'
          }
          requestId={lastRequestId}
        />
        <Button
          type="button"
          variant="primary"
          fullWidth
          onClick={() => void initializeSession()}
        >
          Retry connection
        </Button>
      </AuthCard>
    );
  }

  if (status === 'verification-pending' || (user && !user.emailVerified)) {
    return <Navigate to="/auth/verify-email" replace />;
  }

  if (status !== 'authenticated' || !user) {
    const returnTarget = sanitizeReturnTo(`${location.pathname}${location.search}`);
    const loginParams = new URLSearchParams();
    if (returnTarget !== '/auth/authenticated') {
      loginParams.set('next', returnTarget);
    }
    if (status === 'session-expired') {
      loginParams.set('reason', 'expired');
    }
    const qs = loginParams.toString();
    return <Navigate to={qs ? `/auth/login?${qs}` : '/auth/login'} replace />;
  }

  return <>{children}</>;
}
