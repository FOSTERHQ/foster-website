import type { DesktopHandoffParams } from '../utils/desktopHandoff';

export type AuthStatus =
  | 'initializing'
  | 'signed-out'
  | 'authenticating'
  | 'authenticated'
  | 'verification-pending'
  | 'session-expired'
  | 'network-unavailable';

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  username: string | null;
  bio: string | null;
  avatarUrl: string | null;
  emailVerified: boolean;
  accountStatus: string;
  createdAt: string;
  lastLoginAt: string | null;
}

export interface ConnectedIdentity {
  provider: 'google';
  providerEmail: string;
  linkedAt: string;
  lastUsedAt: string | null;
}

export interface ConnectedIdentitiesSummary {
  hasPassword: boolean;
  identities: ConnectedIdentity[];
}

export interface AuthSessionPayload {
  accessToken: string;
  expiresIn: number;
  csrfToken: string;
  user: AuthUser;
}

export interface RegisterPayload {
  displayName: string;
  email: string;
  password: string;
  username?: string;
}

export interface RegisterOutcome {
  message: string;
  email: string;
  emailVerified: boolean;
  verificationRequired: boolean;
}

export interface VerifyEmailOutcome {
  message: string;
  emailVerified: boolean;
}

export interface AuthMessageOutcome {
  message: string;
}

export interface DesktopHandoffOutcome {
  code: string;
  state: string;
  expiresIn: number;
}

export interface ApiErrorDetail {
  field?: string;
  message: string;
  type?: string;
}

export interface AuthContextValue {
  status: AuthStatus;
  user: AuthUser | null;
  identities: ConnectedIdentitiesSummary | null;
  pendingEmail: string | null;
  errorMessage: string | null;
  errorCode: string | null;
  lastRequestId: string | null;
  googleClientId: string | null;
  apiBaseUrl: string | null;
  desktopDownloadUrl: string | null;
  desktopHandoff: DesktopHandoffParams | null;
  initializeSession: () => Promise<void>;
  register: (payload: RegisterPayload) => Promise<RegisterOutcome>;
  login: (email: string, password: string) => Promise<AuthUser>;
  verifyEmail: (token: string) => Promise<VerifyEmailOutcome>;
  resendVerification: (email: string) => Promise<AuthMessageOutcome>;
  forgotPassword: (email: string) => Promise<AuthMessageOutcome>;
  resetPassword: (token: string, newPassword: string) => Promise<AuthMessageOutcome>;
  authenticateWithGoogle: (
    idToken: string,
    mode?: 'auto' | 'login' | 'register',
  ) => Promise<AuthUser>;
  linkGoogleAccount: (idToken: string) => Promise<ConnectedIdentitiesSummary>;
  issueDesktopAuthCode: (params: DesktopHandoffParams) => Promise<DesktopHandoffOutcome>;
  clearDesktopHandoff: () => void;
  refreshUser: () => Promise<AuthUser | null>;
  logout: () => Promise<void>;
  clearError: () => void;
  setPendingEmail: (email: string | null) => void;
}
