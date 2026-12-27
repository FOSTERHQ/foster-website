import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthLoadingState } from '../components/AuthLoadingState';
import { useAuth } from '../hooks/useAuth';
import { sanitizeReturnTo } from '../utils/authRedirect';
import {
  appendDesktopHandoffQuery,
  parseDesktopHandoffParams,
} from '../utils/desktopHandoff';

export function GuestRoute({ children }: { children: ReactNode }) {
  const { status, user, desktopHandoff } = useAuth();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const nextTarget = sanitizeReturnTo(params.get('next'));
  const activeHandoff = parseDesktopHandoffParams(location.search) ?? desktopHandoff;

  if (status === 'initializing') {
    return (
      <AuthLoadingState
        title="Checking FOSTER session"
        description="Verifying authentication status safely before continuing."
      />
    );
  }

  if (status === 'authenticated' && user?.emailVerified) {
    return <Navigate to={appendDesktopHandoffQuery(nextTarget, activeHandoff)} replace />;
  }

  if (status === 'verification-pending' && user && !user.emailVerified) {
    return (
      <Navigate
        to={appendDesktopHandoffQuery('/auth/verify-email', activeHandoff)}
        replace
      />
    );
  }

  return <>{children}</>;
}
