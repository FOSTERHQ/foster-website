# FOSTER Website Authentication Portal — Integration Map

**Repositories:** `foster-website` (`D:\FOSTER\foster-website`) + `foster-backend` (`D:\FOSTER\foster-backend`)  
**Compatibility Guarantee:** Preserves `foster-desktop` (`D:\FOSTER\foster-desktop`) authentication contracts (`POST /api/v1/auth/{login,refresh,logout}` + DPAPI `auth.vault`) and existing database records untouched.

---

## 1. Endpoint Reuse vs. New Web Extensions

| Flow | Backend Endpoint | Status | Browser Security / Notes |
| --- | --- | --- | --- |
| Account Registration | `POST /api/v1/auth/register` | **Reused directly** | Normalizes email, hashes password with Argon2id, enforces uniqueness & strength, dispatches verification email |
| Email Verification | `POST /api/v1/auth/verify-email` | **Reused directly** | Consumes single-use hashed token, marks `email_verified=true` |
| Resend Verification | `POST /api/v1/auth/resend-verification` | **Reused directly** | Non-enumerating response + rate limited (`60s` client cooldown + server bucket) |
| Forgot Password | `POST /api/v1/auth/password/forgot` | **Reused directly** | Privacy-safe non-enumerating response |
| Reset Password | `POST /api/v1/auth/password/reset` | **Reused directly** | Validates hashed single-use reset token, updates password, revokes active sessions |
| Current User Profile | `GET /api/v1/users/me` | **Reused (dual-audience check)** | Accepts both `foster-desktop` and `foster-web` short-lived `HS256` JWTs in `Authorization: Bearer` |
| Desktop Login / Refresh / Logout | `POST /api/v1/auth/{login,refresh,logout}` | **Preserved unchanged** | Continues returning `refresh_token` in JSON body for Windows DPAPI `auth.vault` |
| Web CSRF Bootstrap | `GET /api/v1/auth/web/csrf` | **New (Web-only)** | Sets `HttpOnly` `foster_csrf_token` cookie and returns `{ csrf_token }` over strict credentialed CORS |
| Web Email/Password Login | `POST /api/v1/auth/web/login` | **New (Web-only)** | Sets `HttpOnly` `foster_refresh_token` cookie scoped to `/api/v1/auth/web`; omits `refresh_token` from JSON |
| Web Session Refresh | `POST /api/v1/auth/web/refresh` | **New (Web-only)** | Requires `HttpOnly` refresh cookie + matching `X-CSRF-Token` + allowed `Origin`; rotates family & detects replay |
| Web Logout | `POST /api/v1/auth/web/logout` | **New (Web-only)** | Revokes session family in DB and clears `foster_refresh_token` cookie |
| Google Sign-Up / Sign-In | `POST /api/v1/auth/web/google` | **New (Web-only)** | Cryptographically verifies Google ID token (`RS256` JWKS, `iss`, `aud`, `exp`, `email_verified=True`); prevents silent merge into pre-existing email/password accounts |
| Connected Identity Status | `GET /api/v1/auth/web/identities` | **New (Web-only)** | Returns `has_password` and linked providers (`google`) for authenticated confirmation page |
| Authenticated Google Linking | `POST /api/v1/auth/web/google/link` | **New (Web-only)** | Requires Bearer JWT + `X-CSRF-Token` + verified matching `normalized_email` before linking `provider_subject` |

---

## 2. Database Changes (`0004_web_and_google_auth`)

1. Alter `users.password_hash` from `NOT NULL` to `NULL` so Google-registered accounts store no fake password (`NULL` rejected safely by `AuthService.login` with timing-safe dummy verification).
2. Add `user_oauth_identities` (`id`, `user_id` FK `users.id ON DELETE CASCADE`, `provider`, `provider_subject`, `provider_email`, `provider_email_verified`, `created_at`, `updated_at`, `last_used_at`) with unique `(provider, provider_subject)` and `(user_id, provider)`.

---

## 3. Browser Storage & Token Rules

- Short-lived JWT access token and active CSRF header value stay **strictly in React / memory** (`AuthProvider` / `sessionService.ts`).
- Long-lived refresh token stays **strictly in `HttpOnly` cookie** (`foster_refresh_token`, `Path=/api/v1/auth/web`).
- `localStorage` and `sessionStorage` store **zero** authentication tokens, user credentials, or Google credentials.
