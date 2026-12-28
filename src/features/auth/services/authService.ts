import {
  apiRequest,
  registerSessionRefreshRunner,
} from './apiClient';
import { sessionStore } from './sessionService';
import type {
  AuthMessageOutcome,
  AuthSessionPayload,
  AuthUser,
  ConnectedIdentitiesSummary,
  ConnectedIdentity,
  DesktopHandoffOutcome,
  RegisterOutcome,
  RegisterPayload,
  VerifyEmailOutcome,
} from '../types/auth.types';
import type { DesktopHandoffParams } from '../utils/desktopHandoff';

interface WireUserOut {
  id: string;
  email: string;
  display_name: string;
  username: string | null;
  bio: string | null;
  avatar_url: string | null;
  email_verified: boolean;
  account_status: string;
  created_at: string;
  last_login_at: string | null;
}

interface WireWebSessionOut {
  access_token: string;
  token_type: 'bearer';
  expires_in: number;
  csrf_token: string;
  user: WireUserOut;
}

interface WireRegisterOut {
  message: string;
  email: string;
  email_verified: boolean;
  verification_required: boolean;
}

interface WireVerifyEmailOut {
  message: string;
  email_verified: boolean;
}

interface WireConnectedIdentitiesOut {
  has_password: boolean;
  identities: {
    provider: 'google';
    provider_email: string;
    linked_at: string;
    last_used_at: string | null;
  }[];
}

function mapUser(wire: WireUserOut): AuthUser {
  return {
    id: wire.id,
    email: wire.email,
    displayName: wire.display_name,
    username: wire.username,
    bio: wire.bio,
    avatarUrl: wire.avatar_url,
    emailVerified: wire.email_verified,
    accountStatus: wire.account_status,
    createdAt: wire.created_at,
    lastLoginAt: wire.last_login_at,
  };
}

function mapSession(wire: WireWebSessionOut): AuthSessionPayload {
  return {
    accessToken: wire.access_token,
    expiresIn: wire.expires_in,
    csrfToken: wire.csrf_token,
    user: mapUser(wire.user),
  };
}

function mapIdentities(wire: WireConnectedIdentitiesOut): ConnectedIdentitiesSummary {
  const identities: ConnectedIdentity[] = wire.identities.map((item) => ({
    provider: item.provider,
    providerEmail: item.provider_email,
    linkedAt: item.linked_at,
    lastUsedAt: item.last_used_at,
  }));
  return {
    hasPassword: wire.has_password,
    identities,
  };
}

export async function checkWebSession(): Promise<boolean> {
  const { data } = await apiRequest<{ has_session: boolean }>('/api/v1/auth/web/session', {
    method: 'GET',
    skipRefresh: true,
  });
  return Boolean(data.has_session);
}

export async function ensureCsrfToken(): Promise<string> {
  const existing = sessionStore.getCsrfToken();
  if (existing) return existing;

  const { data } = await apiRequest<{ csrf_token: string }>('/api/v1/auth/web/csrf', {
    method: 'GET',
    skipRefresh: true,
  });
  sessionStore.setCsrfToken(data.csrf_token);
  return data.csrf_token;
}

export async function refreshWebSession(): Promise<AuthSessionPayload> {
  await ensureCsrfToken();
  const { data } = await apiRequest<WireWebSessionOut>('/api/v1/auth/web/refresh', {
    method: 'POST',
    includeCsrf: true,
    skipRefresh: true,
  });
  const mapped = mapSession(data);
  sessionStore.setSession(mapped);
  return mapped;
}

registerSessionRefreshRunner(async () => {
  try {
    const refreshed = await refreshWebSession();
    return refreshed.accessToken;
  } catch {
    sessionStore.clearSession();
    return null;
  }
});

export async function registerAccount(payload: RegisterPayload): Promise<RegisterOutcome> {
  const { data } = await apiRequest<WireRegisterOut>('/api/v1/auth/register', {
    method: 'POST',
    skipRefresh: true,
    body: {
      display_name: payload.displayName.trim(),
      email: payload.email.trim(),
      password: payload.password,
      ...(payload.username ? { username: payload.username.trim() } : {}),
    },
  });
  return {
    message: data.message,
    email: data.email,
    emailVerified: data.email_verified,
    verificationRequired: data.verification_required,
  };
}

export async function loginWithPassword(
  email: string,
  password: string,
): Promise<AuthSessionPayload> {
  const { data } = await apiRequest<WireWebSessionOut>('/api/v1/auth/web/login', {
    method: 'POST',
    skipRefresh: true,
    body: {
      email: email.trim(),
      password,
      device_name: 'FOSTER-Web',
    },
  });
  const mapped = mapSession(data);
  sessionStore.setSession(mapped);
  return mapped;
}

export async function authenticateGoogleCredential(
  idToken: string,
  mode: 'auto' | 'login' | 'register' = 'auto',
): Promise<AuthSessionPayload> {
  const { data } = await apiRequest<WireWebSessionOut>('/api/v1/auth/web/google', {
    method: 'POST',
    skipRefresh: true,
    body: {
      id_token: idToken,
      mode,
      device_name: 'FOSTER-Web',
    },
  });
  const mapped = mapSession(data);
  sessionStore.setSession(mapped);
  return mapped;
}

export async function verifyEmailToken(token: string): Promise<VerifyEmailOutcome> {
  const { data } = await apiRequest<WireVerifyEmailOut>('/api/v1/auth/verify-email', {
    method: 'POST',
    skipRefresh: true,
    body: { token: token.trim() },
  });
  return {
    message: data.message,
    emailVerified: data.email_verified,
  };
}

export async function resendVerificationEmail(email: string): Promise<AuthMessageOutcome> {
  const { data } = await apiRequest<AuthMessageOutcome>('/api/v1/auth/resend-verification', {
    method: 'POST',
    skipRefresh: true,
    body: { email: email.trim() },
  });
  return data;
}

export async function requestPasswordReset(email: string): Promise<AuthMessageOutcome> {
  const { data } = await apiRequest<AuthMessageOutcome>('/api/v1/auth/password/forgot', {
    method: 'POST',
    skipRefresh: true,
    body: { email: email.trim() },
  });
  return data;
}

export async function confirmPasswordReset(
  token: string,
  newPassword: string,
): Promise<AuthMessageOutcome> {
  const { data } = await apiRequest<AuthMessageOutcome>('/api/v1/auth/password/reset', {
    method: 'POST',
    skipRefresh: true,
    body: {
      token: token.trim(),
      new_password: newPassword,
    },
  });
  return data;
}

export async function fetchCurrentUser(): Promise<AuthUser> {
  const { data } = await apiRequest<WireUserOut>('/api/v1/users/me', {
    method: 'GET',
    requiresAuth: true,
  });
  const user = mapUser(data);
  sessionStore.setUser(user);
  return user;
}

export async function fetchConnectedIdentities(): Promise<ConnectedIdentitiesSummary> {
  const { data } = await apiRequest<WireConnectedIdentitiesOut>(
    '/api/v1/auth/web/identities',
    {
      method: 'GET',
      requiresAuth: true,
    },
  );
  return mapIdentities(data);
}

export async function linkGoogleIdentity(
  idToken: string,
): Promise<ConnectedIdentitiesSummary> {
  await ensureCsrfToken();
  const { data } = await apiRequest<WireConnectedIdentitiesOut>(
    '/api/v1/auth/web/google/link',
    {
      method: 'POST',
      requiresAuth: true,
      includeCsrf: true,
      body: { id_token: idToken },
    },
  );
  return mapIdentities(data);
}

export async function requestDesktopHandoffCode(
  params: DesktopHandoffParams,
): Promise<DesktopHandoffOutcome> {
  await ensureCsrfToken();
  const { data } = await apiRequest<{
    code: string;
    state: string;
    expires_in: number;
  }>('/api/v1/auth/web/desktop-code', {
    method: 'POST',
    requiresAuth: true,
    includeCsrf: true,
    body: {
      code_challenge: params.codeChallenge,
      code_challenge_method: params.codeChallengeMethod,
      state: params.state,
      callback_port: params.callbackPort,
    },
  });
  return {
    code: data.code,
    state: data.state,
    expiresIn: data.expires_in,
  };
}

export async function logoutWebSession(): Promise<void> {
  await ensureCsrfToken();
  try {
    await apiRequest<{ logged_out: boolean }>('/api/v1/auth/web/logout', {
      method: 'POST',
      requiresAuth: true,
      includeCsrf: true,
      skipRefresh: true,
    });
  } finally {
    sessionStore.clearSession();
    sessionStore.setPendingEmail(null);
  }
}
