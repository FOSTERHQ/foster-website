import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthLoadingState } from '../components/AuthLoadingState';
import { useAuth } from '../hooks/useAuth';
import { sanitizeReturnTo } from '../utils/authRedirect';

export function GuestRoute({ children }: { children: ReactNode }) {
  const { status, user } = useAuth();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const nextTarget = sanitizeReturnTo(params.get('next'));

  if (status === 'initializing') {
    return (
      <AuthLoadingState
        title="Checking FOSTER session"
        description="Verifying authentication status safely before continuing."
      />
    );
  }

  if (status === 'authenticated' && user?.emailVerified) {
    return <Navigate to={nextTarget} replace />;
  }

  if (status === 'verification-pending' && user && !user.emailVerified) {
    return <Navigate to="/auth/verify-email" replace />;
  }

  return <>{children}</>;
}
