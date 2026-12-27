# FOSTER Website Authentication Portal Implementation

**Repository:** `foster-website` (`D:\FOSTER\foster-website`)  
**Companion Backend:** `foster-backend` ([WEB_AUTHENTICATION_API.md](file:///D:/FOSTER/foster-backend/docs/WEB_AUTHENTICATION_API.md))  
**Product Boundary:** `foster-website` provides the corporate marketing website and an enterprise account authentication portal (`/auth/*`). Messaging, Message Requests, organizations, workspaces, teams, channels, and real-time collaboration live exclusively in the **FOSTER Windows Desktop application** (`foster-desktop`).

---

## 1. Module & Route Architecture

```text
src/
├── layouts/
│   └── AuthLayout/                # Focused minimal header (logo + Desktop link + Back to website) & footer
└── features/auth/
    ├── components/                # AuthCard, AuthHeader, AuthFooter, AuthDivider, AuthInput,
    │                              # PasswordInput, GoogleAuthButton, AuthErrorMessage,
    │                              # AuthSuccessMessage, AuthLoadingState, VerificationNotice
    ├── context/                   # AuthContext.ts, AuthProvider.tsx (cookie refresh restore on mount)
    ├── guards/                    # GuestRoute.tsx, ProtectedRoute.tsx
    ├── hooks/                     # useAuth.ts
    ├── pages/
    │   ├── Login/                 # /auth/login
    │   ├── Register/              # /auth/register
    │   ├── VerifyEmail/           # /auth/verify-email (token query link, masked email, 60s resend cooldown)
    │   ├── ForgotPassword/        # /auth/forgot-password (non-enumerating privacy-safe confirmation)
    │   ├── ResetPassword/         # /auth/reset-password (token query link + backend policy feedback)
    │   ├── AuthCallback/          # /auth/callback (single-shotStrictMode-safe callback + URL scrub)
    │   └── Authenticated/         # /auth/authenticated (account confirmation + connected methods + desktop CTA)
    ├── services/
    │   ├── sessionService.ts      # InMemoryWebSessionStore (JWT access token + CSRF token in JS memory only)
    │   ├── apiClient.ts           # Fetch wrapper with credentials: 'include', X-CSRF-Token & 401 single-flight retry
    │   ├── authService.ts         # Endpoints for web session, registration, verification, recovery & Google
    │   └── googleAuthService.ts   # Dynamic loader for https://accounts.google.com/gsi/client (Google Identity Services)
    ├── types/                     # TypeScript DTOs & AuthUser model
    ├── utils/
    │   ├── authRedirect.ts        # sanitizeReturnTo() allowlist blocking open redirects & external/scheme URLs
    │   └── authValidation.ts      # Policy checks matching backend + email masking helper
    └── styles/
        └── auth.css               # Shared monochrome (#090909 / #FFFFFF / #171717 / #777777 / #E8E8E8) rules
```

### Website Navigation & Routing

- Top desktop navigation (`Header.tsx`) provides **Sign In** (`/auth/login`), **Get Started** (`/auth/register`), and **Download** (`/download`), plus corresponding mobile menu actions.
- When authenticated, `/auth/login` and `/auth/register` redirect cleanly via `GuestRoute` using `sanitizeReturnTo()` (`/auth/authenticated` by default).
- Unauthenticated visits to `/auth/authenticated` redirect to `/auth/login?next=...` via `ProtectedRoute`.
- `/auth/authenticated` confirms identity, lists connected sign-in methods (`Email & Password` and/or linked `Google`), links verified matching Google accounts when `VITE_GOOGLE_CLIENT_ID` is configured, directs the user to **FOSTER Desktop for Windows**, displays an installer download button **only** when `VITE_DESKTOP_DOWNLOAD_URL` is configured (falling back cleanly to `/download` otherwise), and never constructs a fake web messaging dashboard.

---

## 2. Security & Session Storage Model

- **Zero Web Storage Secrets:** `sessionService.ts` retains the short-lived access JWT, CSRF token, pending verification email, and active PKCE desktop handoff parameters strictly in volatile JS memory. `localStorage` and `sessionStorage` are never written for authentication state.
- **Browser-to-Desktop PKCE Handoff:** When launched from `foster-desktop` with `?desktop_auth=1&code_challenge=...&code_challenge_method=S256&state=...&callback_port=<port>`, the portal validates parameters via [desktopHandoff.ts](file:///D:/FOSTER/foster-website/src/features/auth/utils/desktopHandoff.ts), preserves them across sign-in/registration/verification/recovery navigation, requests a 60s single-use code via `POST /api/v1/auth/web/desktop-code`, and returns `{ code, state }` to Desktop's `http://127.0.0.1:<port>/callback` loopback listener (with `foster://auth/callback` protocol fallback) without exposing tokens or secrets to URLs or Web Storage.
- **HttpOnly Refresh Cookie:** Refresh tokens remain strictly inside `foster_refresh_token` (`HttpOnly`, `Path=/api/v1/auth/web`), excluded from JSON bodies and invisible to `document.cookie`.
- **CSRF + Origin Defense:** Mutating cookie calls (`/web/refresh`, `/web/logout`, `/web/google/link`) invoke `GET /api/v1/auth/web/csrf` and transmit `X-CSRF-Token` over `credentials: 'include'`.
- **Single-Flight Refresh Recovery:** `apiClient.ts` deduplicates concurrent `401` token refreshes via `sessionStore.getRefreshPromise()` and retries once before clearing state on terminal session revocation.
- **Open Redirect Prevention:** `sanitizeReturnTo()` rejects absolute URLs, protocol-relative URLs (`//...`), backslashes, control characters, and unlisted routes outside `APPROVED_INTERNAL_PATHS`.
- **Vercel / Hosting Headers (`vercel.json`):** Rewrites `/auth/:path*` -> `/index.html`, enables `Cross-Origin-Opener-Policy: same-origin-allow-popups` for GIS popups, and restricts scripts/frames/styles via CSP to `'self'` and Google Identity Services (`https://accounts.google.com/gsi/*`, `https://*.googleusercontent.com`).

---

## 3. Environment Configuration & Google Identity Services Setup

Frontend `.env.example` variables:

```ini
VITE_SITE_URL=http://127.0.0.1:5173
VITE_API_BASE_URL=http://127.0.0.1:8000
VITE_GOOGLE_CLIENT_ID=
VITE_DESKTOP_DOWNLOAD_URL=
```

Never place a Google OAuth **client secret** anywhere in `foster-website` or `VITE_*` variables.

### Google Cloud Console Setup Checklist

1. Create or open a Google Cloud project in [Google Cloud Console](https://console.cloud.google.com/).
2. Configure the **Google Auth Platform / OAuth Consent Screen**:
   - Set application name (**FOSTER**), user support email, and developer contact email.
   - Choose **External** (or Internal for Google Workspace-only testing). Only standard profile/email scopes (`openid`, `email`, `profile`) are used by Google Identity Services ID tokens.
   - Complete Google's **App Verification** and **Authorized Domain Verification** before moving from Testing mode to public production availability; verification requirements depend on Google's review policies and cannot be bypassed. Note that standard OAuth Web Client usage does not grant unlimited or guaranteed-free access to unrelated Google Cloud services.
3. Create **Credentials -> OAuth Client ID -> Web application**:
   - Add **Authorized JavaScript origins** for every origin serving the portal, for example:
     - `http://localhost:5173` and `http://127.0.0.1:5173` (local development)
     - Your confirmed HTTPS production website origin (e.g., `https://foster-website-nine.vercel.app` or custom domain).
   - If redirect mode is ever enabled later, add `https://<domain>/auth/callback` under **Authorized redirect URIs**.
4. Copy the resulting public Client ID into:
   - `foster-website`: `VITE_GOOGLE_CLIENT_ID`
   - `foster-backend`: `GOOGLE_CLIENT_ID`
5. **Unconfigured Behavior:** When `VITE_GOOGLE_CLIENT_ID` is unset, FOSTER does **not** simulate Google authentication. `GoogleAuthButton` displays an explicit configuration notice explaining the missing environment variables while keeping email/password authentication active.

---

## 4. Verification & Known Coverage Boundaries

### Commands (`D:\FOSTER\foster-website`)

```powershell
npm run lint        # ESLint
npm test            # Vitest + React Testing Library unit & security tests
npm run build       # TypeScript tsc -b + Vite production bundle
npm run test:e2e    # Real Chromium Playwright E2E against live FastAPI + PostgreSQL 16 + Mailpit
```

### Coverage Scope

- **Unit & Integration UI Suite (`tests/unit/auth-portal.test.tsx`):** Tests open-redirect blocking, password policy validation, registration, resend cooldown, cookie login/session restore, `/auth/authenticated` summary without dashboard elements, logout, Google `409 GOOGLE_ACCOUNT_LINK_REQUIRED` error handling, unconfigured Google notice, and zero `localStorage`/`sessionStorage` persistence using mocked `fetch` responses.
- **Full-Stack Browser E2E (`tests/e2e/website-auth-full-stack.test.ts`):** Launches real headless Chromium against live Vite (`http://127.0.0.1:5174`), live FastAPI (`http://127.0.0.1:8014`), real PostgreSQL 16, and real Mailpit SMTP/UI (`1025`/`8025`), verifying header navigation, registration, email `Web Link` verification, `HttpOnly` `foster_refresh_token` cookie scoping to `/api/v1/auth/web`, page-reload session restoration, logout + `ProtectedRoute` gating, password recovery + reset, responsive mobile layout (`390x844`), and live desktop login compatibility (`POST /api/v1/auth/login`).
- **Live Google Cloud Popup:** Cryptographic `RS256` JWKS signature, rotation, audience, issuer, expiry, and `email_verified` checks are tested with real RSA-2048 keys in `foster-backend`, while interactive live Google Cloud popup clicks require supplying a real `VITE_GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_ID` with authorized JavaScript origins configured in Google Cloud Console.
