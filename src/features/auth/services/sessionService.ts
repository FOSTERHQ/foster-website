import type { AuthUser } from '../types/auth.types';
import type { DesktopHandoffParams } from '../utils/desktopHandoff';

/**
 * Volatile in-memory session holder for the FOSTER web authentication portal.
 *
 * SECURITY INVARIANT:
 * - Access tokens and CSRF header tokens exist strictly in JS memory.
 * - Long-lived refresh tokens stay exclusively in HttpOnly server-managed cookies.
 * - localStorage and sessionStorage are never written for authentication state.
 */
class InMemoryWebSessionStore {
  private accessToken: string | null = null;
  private csrfToken: string | null = null;
  private user: AuthUser | null = null;
  private pendingEmail: string | null = null;
  private desktopHandoff: DesktopHandoffParams | null = null;
  private refreshInFlight: Promise<string | null> | null = null;

  public getAccessToken(): string | null {
    return this.accessToken;
  }

  public getCsrfToken(): string | null {
    return this.csrfToken;
  }

  public getUser(): AuthUser | null {
    return this.user;
  }

  public getPendingEmail(): string | null {
    return this.pendingEmail;
  }

  public setSession(params: {
    accessToken: string;
    csrfToken: string;
    user: AuthUser;
  }): void {
    this.accessToken = params.accessToken;
    this.csrfToken = params.csrfToken;
    this.user = params.user;
    if (params.user.emailVerified) {
      this.pendingEmail = null;
    } else {
      this.pendingEmail = params.user.email;
    }
  }

  public setCsrfToken(token: string): void {
    this.csrfToken = token;
  }

  public setUser(user: AuthUser | null): void {
    this.user = user;
  }

  public setPendingEmail(email: string | null): void {
    this.pendingEmail = email;
  }

  public getRefreshPromise(): Promise<string | null> | null {
    return this.refreshInFlight;
  }

  public setRefreshPromise(promise: Promise<string | null> | null): void {
    this.refreshInFlight = promise;
  }

  public clearSession(): void {
    this.accessToken = null;
    this.user = null;
    this.refreshInFlight = null;
  }

  public getDesktopHandoff(): DesktopHandoffParams | null {
    return this.desktopHandoff;
  }

  public setDesktopHandoff(params: DesktopHandoffParams | null): void {
    this.desktopHandoff = params;
  }

  public clearDesktopHandoff(): void {
    this.desktopHandoff = null;
  }
}

export const sessionStore = new InMemoryWebSessionStore();
