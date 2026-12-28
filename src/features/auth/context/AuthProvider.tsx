import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { AuthContext } from './AuthContext';
import {
  ApiClientError,
  getApiBaseUrl,
  getDesktopDownloadUrl,
  getGoogleClientId,
} from '../services/apiClient';
import {
  authenticateGoogleCredential,
  checkWebSession,
  confirmPasswordReset,
  ensureCsrfToken,
  fetchConnectedIdentities,
  fetchCurrentUser,
  linkGoogleIdentity,
  loginWithPassword,
  logoutWebSession,
  refreshWebSession,
  registerAccount,
  requestDesktopHandoffCode,
  requestPasswordReset,
  resendVerificationEmail,
  verifyEmailToken,
} from '../services/authService';
import { sessionStore } from '../services/sessionService';
import type {
  AuthContextValue,
  AuthMessageOutcome,
  AuthStatus,
  AuthUser,
  ConnectedIdentitiesSummary,
  DesktopHandoffOutcome,
  RegisterOutcome,
  RegisterPayload,
  VerifyEmailOutcome,
} from '../types/auth.types';
import {
  parseDesktopHandoffParams,
  type DesktopHandoffParams,
} from '../utils/desktopHandoff';

const EXPIRED_SESSION_CODES: ReadonlySet<string> = new Set([
  'SESSION_EXPIRED',
  'REFRESH_TOKEN_REUSED',
  'SESSION_REVOKED',
  'INVALID_REFRESH_TOKEN',
]);

export function AuthProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const [status, setStatus] = useState<AuthStatus>('initializing');
  const [user, setUser] = useState<AuthUser | null>(null);
  const [identities, setIdentities] = useState<ConnectedIdentitiesSummary | null>(null);
  const [pendingEmail, setPendingEmailState] = useState<string | null>(null);
  const [handoffRevision, setHandoffRevision] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [lastRequestId, setLastRequestId] = useState<string | null>(null);

  const initStartedRef = useRef(false);
  const apiBaseUrl = getApiBaseUrl();
  const googleClientId = getGoogleClientId();
  const desktopDownloadUrl = getDesktopDownloadUrl();

  const parsedDesktopHandoff = useMemo(
    () => parseDesktopHandoffParams(location.search),
    [location.search],
  );

  useEffect(() => {
    if (parsedDesktopHandoff) {
      sessionStore.setDesktopHandoff(parsedDesktopHandoff);
    }
  }, [parsedDesktopHandoff]);

  const desktopHandoff = useMemo(
    () => parsedDesktopHandoff ?? sessionStore.getDesktopHandoff(),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [parsedDesktopHandoff, handoffRevision],
  );

  const clearDesktopHandoff = useCallback(() => {
    sessionStore.clearDesktopHandoff();
    setHandoffRevision((prev) => prev + 1);
  }, []);

  const clearError = useCallback(() => {
    setErrorMessage(null);
    setErrorCode(null);
  }, []);

  const setPendingEmail = useCallback((email: string | null) => {
    sessionStore.setPendingEmail(email);
    setPendingEmailState(email);
  }, []);

  const recordError = useCallback((err: unknown, fallbackMessage: string): never => {
    if (err instanceof ApiClientError) {
      setErrorMessage(err.message);
      setErrorCode(err.code);
      setLastRequestId(err.requestId);
      throw err;
    }
    const message = err instanceof Error ? err.message : fallbackMessage;
    setErrorMessage(message);
    setErrorCode('UNEXPECTED_ERROR');
    throw err;
  }, []);

  const loadAuthenticatedContext = useCallback(async (seedUser?: AuthUser): Promise<AuthUser> => {
    const profile = await fetchCurrentUser();
    setUser(profile);
    if (!profile.emailVerified) {
      sessionStore.setPendingEmail(profile.email);
      setPendingEmailState(profile.email);
      setIdentities(null);
      setStatus('verification-pending');
      return profile;
    }

    try {
      const idSummary = await fetchConnectedIdentities();
      setIdentities(idSummary);
    } catch {
      setIdentities({
        hasPassword: true,
        identities: [],
      });
    }

    setPendingEmailState(null);
    sessionStore.setPendingEmail(null);
    setStatus('authenticated');
    return seedUser && profile.id === seedUser.id ? profile : profile;
  }, []);

  const initializeSession = useCallback(async () => {
    setStatus('initializing');
    clearError();

    if (!apiBaseUrl) {
      sessionStore.clearSession();
      setUser(null);
      setIdentities(null);
      setStatus('signed-out');
      return;
    }

    try {
      const [, hasActiveSession] = await Promise.all([ensureCsrfToken(), checkWebSession()]);
      if (!hasActiveSession) {
        sessionStore.clearSession();
        setUser(null);
        setIdentities(null);
        setStatus('signed-out');
        return;
      }
      const session = await refreshWebSession();
      await loadAuthenticatedContext(session.user);
    } catch (err) {
      sessionStore.clearSession();
      setUser(null);
      setIdentities(null);

      if (err instanceof ApiClientError) {
        setLastRequestId(err.requestId);
        if (err.isNetworkError || err.code === 'NETWORK_UNAVAILABLE' || err.code === 'REQUEST_TIMEOUT') {
          setErrorCode(err.code);
          setErrorMessage(err.message);
          setStatus('network-unavailable');
          return;
        }
        if (EXPIRED_SESSION_CODES.has(err.code)) {
          setErrorCode(err.code);
          setErrorMessage(err.message);
          setStatus('session-expired');
          return;
        }
      }
      setStatus('signed-out');
    }
  }, [apiBaseUrl, clearError, loadAuthenticatedContext]);

  useEffect(() => {
    if (initStartedRef.current) return;
    initStartedRef.current = true;
    void initializeSession();
  }, [initializeSession]);

  const register = useCallback(
    async (payload: RegisterPayload): Promise<RegisterOutcome> => {
      clearError();
      try {
        const result = await registerAccount(payload);
        sessionStore.clearSession();
        setUser(null);
        setIdentities(null);
        setPendingEmail(result.email);
        setStatus('verification-pending');
        return result;
      } catch (err) {
        return recordError(err, 'Unable to create your FOSTER account.');
      }
    },
    [clearError, recordError, setPendingEmail],
  );

  const login = useCallback(
    async (email: string, password: string): Promise<AuthUser> => {
      clearError();
      setStatus('authenticating');
      try {
        const session = await loginWithPassword(email, password);
        return await loadAuthenticatedContext(session.user);
      } catch (err) {
        sessionStore.clearSession();
        setUser(null);
        setIdentities(null);
        if (err instanceof ApiClientError && err.code === 'EMAIL_NOT_VERIFIED') {
          setPendingEmail(email.trim());
          setStatus('verification-pending');
        } else if (err instanceof ApiClientError && err.isNetworkError) {
          setStatus('network-unavailable');
        } else {
          setStatus('signed-out');
        }
        return recordError(err, 'Unable to sign in with email and password.');
      }
    },
    [clearError, loadAuthenticatedContext, recordError, setPendingEmail],
  );

  const authenticateWithGoogle = useCallback(
    async (
      idToken: string,
      mode: 'auto' | 'login' | 'register' = 'auto',
    ): Promise<AuthUser> => {
      clearError();
      setStatus('authenticating');
      try {
        const session = await authenticateGoogleCredential(idToken, mode);
        return await loadAuthenticatedContext(session.user);
      } catch (err) {
        sessionStore.clearSession();
        setUser(null);
        setIdentities(null);
        if (err instanceof ApiClientError && err.isNetworkError) {
          setStatus('network-unavailable');
        } else {
          setStatus('signed-out');
        }
        return recordError(err, 'Unable to complete Google sign-in.');
      }
    },
    [clearError, loadAuthenticatedContext, recordError],
  );

  const linkGoogleAccount = useCallback(
    async (idToken: string): Promise<ConnectedIdentitiesSummary> => {
      clearError();
      try {
        const summary = await linkGoogleIdentity(idToken);
        setIdentities(summary);
        return summary;
      } catch (err) {
        return recordError(err, 'Unable to connect Google account.');
      }
    },
    [clearError, recordError],
  );

  const issueDesktopAuthCode = useCallback(
    async (params: DesktopHandoffParams): Promise<DesktopHandoffOutcome> => {
      clearError();
      try {
        return await requestDesktopHandoffCode(params);
      } catch (err) {
        return recordError(err, 'Unable to issue FOSTER Desktop authorization code.');
      }
    },
    [clearError, recordError],
  );

  const verifyEmail = useCallback(
    async (token: string): Promise<VerifyEmailOutcome> => {
      clearError();
      try {
        const result = await verifyEmailToken(token);
        if (sessionStore.getAccessToken()) {
          await loadAuthenticatedContext();
        } else {
          setStatus('signed-out');
          setPendingEmail(null);
        }
        return result;
      } catch (err) {
        return recordError(err, 'Unable to verify email token.');
      }
    },
    [clearError, loadAuthenticatedContext, recordError, setPendingEmail],
  );

  const resendVerification = useCallback(
    async (email: string): Promise<AuthMessageOutcome> => {
      clearError();
      try {
        return await resendVerificationEmail(email);
      } catch (err) {
        return recordError(err, 'Unable to resend verification email.');
      }
    },
    [clearError, recordError],
  );

  const forgotPassword = useCallback(
    async (email: string): Promise<AuthMessageOutcome> => {
      clearError();
      try {
        return await requestPasswordReset(email);
      } catch (err) {
        return recordError(err, 'Unable to submit password reset request.');
      }
    },
    [clearError, recordError],
  );

  const resetPassword = useCallback(
    async (token: string, newPassword: string): Promise<AuthMessageOutcome> => {
      clearError();
      try {
        const outcome = await confirmPasswordReset(token, newPassword);
        sessionStore.clearSession();
        setUser(null);
        setIdentities(null);
        setStatus('signed-out');
        return outcome;
      } catch (err) {
        return recordError(err, 'Unable to reset password.');
      }
    },
    [clearError, recordError],
  );

  const refreshUser = useCallback(async (): Promise<AuthUser | null> => {
    try {
      return await loadAuthenticatedContext();
    } catch {
      return null;
    }
  }, [loadAuthenticatedContext]);

  const logout = useCallback(async (): Promise<void> => {
    clearError();
    try {
      await logoutWebSession();
    } catch {
      // Clear client session state even if network dropped during sign-out request.
      sessionStore.clearSession();
      sessionStore.setPendingEmail(null);
    } finally {
      setUser(null);
      setIdentities(null);
      setPendingEmailState(null);
      setStatus('signed-out');
    }
  }, [clearError]);

  const value = useMemo<AuthContextValue>(
    () => ({
      status,
      user,
      identities,
      pendingEmail,
      errorMessage,
      errorCode,
      lastRequestId,
      googleClientId,
      apiBaseUrl,
      desktopDownloadUrl,
      desktopHandoff,
      initializeSession,
      register,
      login,
      verifyEmail,
      resendVerification,
      forgotPassword,
      resetPassword,
      authenticateWithGoogle,
      linkGoogleAccount,
      issueDesktopAuthCode,
      clearDesktopHandoff,
      refreshUser,
      logout,
      clearError,
      setPendingEmail,
    }),
    [
      status,
      user,
      identities,
      pendingEmail,
      errorMessage,
      errorCode,
      lastRequestId,
      googleClientId,
      apiBaseUrl,
      desktopDownloadUrl,
      desktopHandoff,
      initializeSession,
      register,
      login,
      verifyEmail,
      resendVerification,
      forgotPassword,
      resetPassword,
      authenticateWithGoogle,
      linkGoogleAccount,
      issueDesktopAuthCode,
      clearDesktopHandoff,
      refreshUser,
      logout,
      clearError,
      setPendingEmail,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
