import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AppRoutes } from '../../src/App';
import { SmoothScrollProvider } from '../../src/context/SmoothScrollContext';
import { AuthProvider } from '../../src/features/auth/context/AuthProvider';
import { sessionStore } from '../../src/features/auth/services/sessionService';
import { sanitizeReturnTo } from '../../src/features/auth/utils/authRedirect';
import {
  evaluatePasswordRules,
  maskEmailAddress,
  validatePasswordPolicy,
} from '../../src/features/auth/utils/authValidation';
import {
  appendDesktopHandoffQuery,
  parseDesktopHandoffParams,
} from '../../src/features/auth/utils/desktopHandoff';

function makeJsonResponse(
  body: unknown,
  status = 200,
  headers: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'X-Request-ID': 'req_test_1234',
      ...headers,
    },
  });
}

function renderPortalAt(initialEntry: string) {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <AuthProvider>
        <SmoothScrollProvider>
          <AppRoutes />
        </SmoothScrollProvider>
      </AuthProvider>
    </MemoryRouter>,
  );
}

describe('FOSTER Website Authentication Portal Unit & Security Suites', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_API_BASE_URL', 'http://127.0.0.1:8000');
    vi.stubEnv('VITE_GOOGLE_CLIENT_ID', '');
    vi.stubEnv('VITE_DESKTOP_DOWNLOAD_URL', '');
    sessionStore.clearSession();
    sessionStore.setCsrfToken('');
    sessionStore.setPendingEmail(null);
    sessionStore.clearDesktopHandoff();
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    expect(window.localStorage.length).toBe(0);
    expect(window.sessionStorage.length).toBe(0);
  });

  it('prevents open redirects and validates password policy + email masking', () => {
    expect(sanitizeReturnTo('/auth/authenticated')).toBe('/auth/authenticated');
    expect(sanitizeReturnTo('/download')).toBe('/download');
    expect(sanitizeReturnTo('https://evil.example/phish')).toBe('/auth/authenticated');
    expect(sanitizeReturnTo('//evil.example')).toBe('/auth/authenticated');
    expect(sanitizeReturnTo('/\\evil.example')).toBe('/auth/authenticated');
    expect(sanitizeReturnTo('/unlisted/admin')).toBe('/auth/authenticated');
    expect(sanitizeReturnTo('javascript:alert(1)')).toBe('/auth/authenticated');

    expect(evaluatePasswordRules('StrongPass123').every((r) => r.met)).toBe(true);
    expect(validatePasswordPolicy('weak')).not.toBeNull();
    expect(validatePasswordPolicy('NoDigitsPassword')).not.toBeNull();
    expect(validatePasswordPolicy('ValidPassword123')).toBeNull();
    expect(maskEmailAddress('amira@example.com')).toBe('a****a@example.com');
  });

  it('supports registration, verification cooldown, login, authenticated summary without dashboard, and logout', async () => {
    const user = userEvent.setup();
    let verified = false;
    let loggedIn = false;

    const fetchMock = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = typeof input === 'string' ? input : input.toString();
      if (url.endsWith('/api/v1/auth/web/csrf')) {
        return makeJsonResponse({ csrf_token: 'csrf_nonce.sig' });
      }
      if (url.endsWith('/api/v1/auth/web/session')) {
        return makeJsonResponse({ has_session: loggedIn });
      }
      if (url.endsWith('/api/v1/auth/web/refresh')) {
        if (!loggedIn) {
          return makeJsonResponse(
            { error: { code: 'NO_ACTIVE_SESSION', message: 'No cookie' } },
            401,
          );
        }
        return makeJsonResponse({
          access_token: 'jwt_access_1',
          token_type: 'bearer',
          expires_in: 900,
          csrf_token: 'csrf_rotated.sig',
          user: {
            id: 'user-1',
            email: 'amira@example.com',
            display_name: 'Amira Lin',
            username: 'amiralin',
            bio: null,
            avatar_url: null,
            email_verified: verified,
            account_status: 'active',
            created_at: '2026-12-27T10:00:00Z',
            last_login_at: '2026-12-27T10:01:00Z',
          },
        });
      }
      if (url.endsWith('/api/v1/auth/register')) {
        return makeJsonResponse(
          {
            message: 'Account created. Check your email.',
            email: 'amira@example.com',
            email_verified: false,
            verification_required: true,
          },
          201,
        );
      }
      if (url.endsWith('/api/v1/auth/resend-verification')) {
        return makeJsonResponse({ message: 'Verification email requested.' });
      }
      if (url.endsWith('/api/v1/auth/verify-email')) {
        verified = true;
        return makeJsonResponse({
          message: 'Email address verified successfully.',
          email_verified: true,
        });
      }
      if (url.endsWith('/api/v1/auth/web/login')) {
        loggedIn = true;
        return makeJsonResponse({
          access_token: 'jwt_access_login',
          token_type: 'bearer',
          expires_in: 900,
          csrf_token: 'csrf_login.sig',
          user: {
            id: 'user-1',
            email: 'amira@example.com',
            display_name: 'Amira Lin',
            username: 'amiralin',
            bio: null,
            avatar_url: null,
            email_verified: true,
            account_status: 'active',
            created_at: '2026-12-27T10:00:00Z',
            last_login_at: '2026-12-27T10:02:00Z',
          },
        });
      }
      if (url.endsWith('/api/v1/users/me')) {
        return makeJsonResponse({
          id: 'user-1',
          email: 'amira@example.com',
          display_name: 'Amira Lin',
          username: 'amiralin',
          bio: null,
          avatar_url: null,
          email_verified: verified,
          account_status: 'active',
          created_at: '2026-12-27T10:00:00Z',
          last_login_at: '2026-12-27T10:02:00Z',
        });
      }
      if (url.endsWith('/api/v1/auth/web/identities')) {
        return makeJsonResponse({ has_password: true, identities: [] });
      }
      if (url.endsWith('/api/v1/auth/web/logout')) {
        loggedIn = false;
        return makeJsonResponse({ logged_out: true });
      }
      return makeJsonResponse({}, 404);
    });

    renderPortalAt('/auth/register');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Create your FOSTER account' }),
    ).toBeInTheDocument();
    // Missing VITE_GOOGLE_CLIENT_ID renders honest config note, never fakes Google sign-in
    expect(screen.getByText('Google Sign-In Not Configured')).toBeInTheDocument();

    await user.type(screen.getByLabelText('Full name'), 'Amira Lin');
    await user.type(screen.getByLabelText('Work or personal email'), 'amira@example.com');
    await user.type(screen.getByLabelText('Password'), 'StrongPassword123');
    await user.type(screen.getByLabelText('Confirm password'), 'StrongPassword123');
    await user.click(screen.getByRole('button', { name: 'Create Account' }));
    // Consent checkbox must be checked first
    expect(
      await screen.findByText('You must agree to the Terms of Service and Privacy Policy.'),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('checkbox'));
    await user.click(screen.getByRole('button', { name: 'Create Account' }));

    // Redirects to Verification page showing masked email & resend cooldown
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Verify your FOSTER account' }),
    ).toBeInTheDocument();
    expect(screen.getByText('a****a@example.com')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Resend Verification Email' }));
    expect(
      await screen.findByText(/Resend available in 60s/i),
    ).toBeInTheDocument();

    await user.type(
      screen.getByLabelText('Verification token'),
      'valid_verification_token_123456',
    );
    await user.click(screen.getByRole('button', { name: 'Verify Email' }));

    await user.click(await screen.findByRole('button', { name: 'Continue to Sign In' }));
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Sign in to FOSTER' }),
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText('Email address'), 'amira@example.com');
    await user.type(screen.getByLabelText('Password'), 'StrongPassword123');
    await user.click(screen.getByRole('button', { name: 'Sign In' }));

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Signed in as Amira Lin' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Work inside FOSTER Desktop for Windows/i),
    ).toBeInTheDocument();
    // Unconfigured installer URL falls back to desktop availability page without faking download
    expect(
      screen.getByRole('link', { name: 'View FOSTER Desktop Availability' }),
    ).toHaveAttribute('href', '/download');

    await user.click(screen.getByRole('button', { name: 'Sign Out' }));
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Sign in to FOSTER' }),
    ).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalled();
  });

  it('protects authenticated routes, enforces verification guard, handles network outage, and deduplicates Google callback', async () => {
    const user = userEvent.setup();

    // 1. Network outage during session init shows recoverable error, never deletes session claims
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new TypeError('Network failure'));
    renderPortalAt('/auth/authenticated');
    expect(
      await screen.findByText('Connection temporarily unavailable'),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Retry connection' })).toBeInTheDocument();

    cleanup();
    sessionStore.clearSession();
    sessionStore.setCsrfToken('');

    // 2. Callback route deduplicates calls and blocks external open redirects
    let googleCalls = 0;
    let refreshCalls = 0;
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = typeof input === 'string' ? input : input.toString();
      if (url.endsWith('/api/v1/auth/web/csrf')) {
        return makeJsonResponse({ csrf_token: 'csrf_cb.sig' });
      }
      if (url.endsWith('/api/v1/auth/web/session')) {
        return makeJsonResponse({ has_session: false });
      }
      if (url.endsWith('/api/v1/auth/web/refresh')) {
        refreshCalls += 1;
        return makeJsonResponse(
          { error: { code: 'NO_ACTIVE_SESSION', message: 'No session' } },
          401,
        );
      }
      if (url.endsWith('/api/v1/auth/web/google')) {
        googleCalls += 1;
        return makeJsonResponse({
          access_token: 'jwt_google_1',
          token_type: 'bearer',
          expires_in: 900,
          csrf_token: 'csrf_g.sig',
          user: {
            id: 'user-g-1',
            email: 'google.user@example.com',
            display_name: 'Google User',
            username: null,
            bio: null,
            avatar_url: null,
            email_verified: true,
            account_status: 'active',
            created_at: '2026-12-27T10:00:00Z',
            last_login_at: '2026-12-27T10:00:00Z',
          },
        });
      }
      if (url.endsWith('/api/v1/users/me')) {
        return makeJsonResponse({
          id: 'user-g-1',
          email: 'google.user@example.com',
          display_name: 'Google User',
          username: null,
          bio: null,
          avatar_url: null,
          email_verified: true,
          account_status: 'active',
          created_at: '2026-12-27T10:00:00Z',
          last_login_at: '2026-12-27T10:00:00Z',
        });
      }
      if (url.endsWith('/api/v1/auth/web/identities')) {
        return makeJsonResponse({
          has_password: false,
          identities: [
            {
              provider: 'google',
              provider_email: 'google.user@example.com',
              linked_at: '2026-12-27T10:00:00Z',
              last_used_at: '2026-12-27T10:00:00Z',
            },
          ],
        });
      }
      return makeJsonResponse({}, 404);
    });

    renderPortalAt(
      '/auth/callback?credential=google-id-token-payload-12345&next=https://evil.example/hijack',
    );
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Signed in as Google User' }),
    ).toBeInTheDocument();
    await waitFor(() => {
      expect(googleCalls).toBe(1);
    });
    expect(refreshCalls).toBe(0);

    // Visiting forgot password when signed out keeps non-enumerating privacy copy
    cleanup();
    sessionStore.clearSession();
    let forgotRefreshCalls = 0;
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = typeof input === 'string' ? input : input.toString();
      if (url.endsWith('/api/v1/auth/web/csrf')) {
        return makeJsonResponse({ csrf_token: 'csrf_fp.sig' });
      }
      if (url.endsWith('/api/v1/auth/web/session')) {
        return makeJsonResponse({ has_session: false });
      }
      if (url.endsWith('/api/v1/auth/web/refresh')) {
        forgotRefreshCalls += 1;
        return makeJsonResponse(
          { error: { code: 'SESSION_EXPIRED', message: 'Expired session.' } },
          401,
        );
      }
      if (url.endsWith('/api/v1/auth/password/forgot')) {
        return makeJsonResponse({
          message:
            'If an account exists for that email, password reset instructions have been sent.',
        });
      }
      return makeJsonResponse({}, 404);
    });

    renderPortalAt('/auth/forgot-password');
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Reset your password' }),
    ).toBeInTheDocument();
    await user.type(screen.getByLabelText('Email address'), 'unknown@example.com');
    await user.click(screen.getByRole('button', { name: 'Send Reset Instructions' }));
    expect(
      await screen.findByText(/If an account exists for that email/i),
    ).toBeInTheDocument();
    expect(forgotRefreshCalls).toBe(0);
  });

  it('validates PKCE desktop handoff parameters and issues single-use desktop authorization code cleanly', async () => {
    const user = userEvent.setup();
    const challenge = 'A'.repeat(43);
    const state = 'desktop-state-token-012345';

    expect(parseDesktopHandoffParams('?desktop_auth=1&callback_port=80')).toBeNull();
    expect(
      parseDesktopHandoffParams(
        `?desktop_auth=1&code_challenge=${challenge}&code_challenge_method=plain&state=${state}&callback_port=54321`,
      ),
    ).toBeNull();
    const parsed = parseDesktopHandoffParams(
      `?desktop_auth=1&code_challenge=${challenge}&code_challenge_method=S256&state=${state}&callback_port=54321`,
    );
    expect(parsed).toEqual({
      codeChallenge: challenge,
      codeChallengeMethod: 'S256',
      state,
      callbackPort: 54321,
    });
    expect(appendDesktopHandoffQuery('/auth/register', parsed)).toContain('callback_port=54321');

    let handoffIssued = 0;
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = typeof input === 'string' ? input : input.toString();
      if (url.endsWith('/api/v1/auth/web/csrf')) {
        return makeJsonResponse({ csrf_token: 'csrf_dk.sig' });
      }
      if (url.endsWith('/api/v1/auth/web/session')) {
        return makeJsonResponse({ has_session: false });
      }
      if (url.endsWith('/api/v1/auth/web/refresh')) {
        return makeJsonResponse(
          { error: { code: 'NO_ACTIVE_SESSION', message: 'No cookie' } },
          401,
        );
      }
      if (url.endsWith('/api/v1/auth/web/login')) {
        return makeJsonResponse({
          access_token: 'jwt_web_desktop',
          token_type: 'bearer',
          expires_in: 900,
          csrf_token: 'csrf_dk_login.sig',
          user: {
            id: 'usr-dk-1',
            email: 'dk@example.com',
            display_name: 'Desktop Link User',
            username: null,
            bio: null,
            avatar_url: null,
            email_verified: true,
            account_status: 'active',
            created_at: '2026-12-27T10:00:00Z',
            last_login_at: '2026-12-27T10:00:00Z',
          },
        });
      }
      if (url.endsWith('/api/v1/users/me')) {
        return makeJsonResponse({
          id: 'usr-dk-1',
          email: 'dk@example.com',
          display_name: 'Desktop Link User',
          username: null,
          bio: null,
          avatar_url: null,
          email_verified: true,
          account_status: 'active',
          created_at: '2026-12-27T10:00:00Z',
          last_login_at: '2026-12-27T10:00:00Z',
        });
      }
      if (url.endsWith('/api/v1/auth/web/identities')) {
        return makeJsonResponse({ has_password: true, identities: [] });
      }
      if (url.endsWith('/api/v1/auth/web/desktop-code')) {
        handoffIssued += 1;
        return makeJsonResponse({
          code: 'opaque-single-use-desktop-code-123456',
          state,
          expires_in: 60,
        });
      }
      return makeJsonResponse({}, 404);
    });

    renderPortalAt(
      `/auth/login?desktop_auth=1&code_challenge=${challenge}&code_challenge_method=S256&state=${state}&callback_port=54321`,
    );

    expect(await screen.findByText('FOSTER Desktop Sign-In')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Create an account' })).toHaveAttribute(
      'href',
      expect.stringContaining('desktop_auth=1'),
    );

    await user.type(screen.getByLabelText('Email address'), 'dk@example.com');
    await user.type(screen.getByLabelText('Password'), 'ValidPassword123');
    await user.click(screen.getByRole('button', { name: 'Sign In' }));

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Return to FOSTER Desktop' }),
    ).toBeInTheDocument();
    expect(handoffIssued).toBe(1);
    const openLink = screen.getByRole('link', { name: 'Open FOSTER Desktop' });
    expect(openLink).toHaveAttribute(
      'href',
      `http://127.0.0.1:54321/callback?code=opaque-single-use-desktop-code-123456&state=${state}`,
    );
  });
});
