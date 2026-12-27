import { sessionStore } from './sessionService';
import type { ApiErrorDetail } from '../types/auth.types';

export interface BackendErrorEnvelope {
  error?: {
    code?: string;
    message?: string;
    request_id?: string;
    details?: ApiErrorDetail[];
  };
}

export class ApiClientError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly requestId: string | null;
  public readonly details: ApiErrorDetail[];
  public readonly isNetworkError: boolean;
  public readonly retryAfterSeconds: number | null;

  constructor(params: {
    message: string;
    statusCode: number;
    code: string;
    requestId?: string | null;
    details?: ApiErrorDetail[];
    isNetworkError?: boolean;
    retryAfterSeconds?: number | null;
  }) {
    super(params.message);
    this.name = 'ApiClientError';
    this.statusCode = params.statusCode;
    this.code = params.code;
    this.requestId = params.requestId ?? null;
    this.details = params.details ?? [];
    this.isNetworkError = Boolean(params.isNetworkError);
    this.retryAfterSeconds = params.retryAfterSeconds ?? null;
  }
}

export function getApiBaseUrl(): string | null {
  const raw = (import.meta.env.VITE_API_BASE_URL ?? '').trim();
  if (!raw) return null;
  return raw.replace(/\/+$/, '');
}

export function getGoogleClientId(): string | null {
  const raw = (import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '').trim();
  return raw.length > 0 ? raw : null;
}

export function getDesktopDownloadUrl(): string | null {
  const raw = (import.meta.env.VITE_DESKTOP_DOWNLOAD_URL ?? '').trim();
  if (!raw) return null;
  if (raw.startsWith('https://') || raw.startsWith('/')) {
    return raw;
  }
  return null;
}

function createRequestId(): string {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return globalThis.crypto.randomUUID();
  }
  return `web_${Date.now()}_${Math.random().toString(16).slice(2, 10)}`;
}

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  requiresAuth?: boolean;
  includeCsrf?: boolean;
  skipRefresh?: boolean;
  timeoutMs?: number;
}

type RefreshRunner = () => Promise<string | null>;

let registeredRefreshRunner: RefreshRunner | null = null;

export function registerSessionRefreshRunner(runner: RefreshRunner): void {
  registeredRefreshRunner = runner;
}

async function ensureSingleFlightAccessToken(): Promise<string | null> {
  const existingPromise = sessionStore.getRefreshPromise();
  if (existingPromise) {
    return existingPromise;
  }
  if (!registeredRefreshRunner) {
    return null;
  }
  const nextPromise = registeredRefreshRunner().finally(() => {
    if (sessionStore.getRefreshPromise() === nextPromise) {
      sessionStore.setRefreshPromise(null);
    }
  });
  sessionStore.setRefreshPromise(nextPromise);
  return nextPromise;
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
  _retryAttempted = false,
): Promise<{ data: T; requestId: string | null }> {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    throw new ApiClientError({
      statusCode: 503,
      code: 'API_NOT_CONFIGURED',
      message:
        'Authentication service URL is not configured (VITE_API_BASE_URL). Configure your backend URL in .env.',
      isNetworkError: false,
    });
  }

  const method = options.method ?? 'GET';
  const requestId = createRequestId();
  const headers: Record<string, string> = {
    Accept: 'application/json',
    'X-Request-ID': requestId,
  };

  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  if (options.requiresAuth) {
    const token = sessionStore.getAccessToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  if (options.includeCsrf) {
    const csrf = sessionStore.getCsrfToken();
    if (csrf) {
      headers['X-CSRF-Token'] = csrf;
    }
  }

  const controller = new AbortController();
  const timeoutMs = options.timeoutMs ?? 12_000;
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  let response: Response;
  try {
    response = await globalThis.fetch(`${baseUrl}${path}`, {
      method,
      headers,
      credentials: 'include',
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      signal: controller.signal,
    });
  } catch (err) {
    window.clearTimeout(timer);
    const isAbort = err instanceof Error && err.name === 'AbortError';
    throw new ApiClientError({
      statusCode: 0,
      code: isAbort ? 'REQUEST_TIMEOUT' : 'NETWORK_UNAVAILABLE',
      message: isAbort
        ? 'The authentication request timed out. Check your connection and try again.'
        : 'Unable to reach FOSTER authentication services. Verify your connection and try again.',
      requestId,
      isNetworkError: true,
    });
  } finally {
    window.clearTimeout(timer);
  }

  const responseRequestId = response.headers.get('X-Request-ID') ?? requestId;

  if (
    response.status === 401 &&
    options.requiresAuth &&
    !options.skipRefresh &&
    !_retryAttempted &&
    registeredRefreshRunner
  ) {
    const refreshedAccess = await ensureSingleFlightAccessToken();
    if (refreshedAccess) {
      return apiRequest<T>(path, options, true);
    }
  }

  let parsedBody: unknown = null;
  const contentType = response.headers.get('content-type') ?? '';
  if (contentType.includes('application/json')) {
    try {
      parsedBody = await response.json();
    } catch {
      parsedBody = null;
    }
  }

  if (!response.ok) {
    const envelope = (parsedBody ?? {}) as BackendErrorEnvelope;
    const retryHeader = response.headers.get('Retry-After');
    const retrySeconds = retryHeader ? Number.parseInt(retryHeader, 10) : Number.NaN;
    const retryAfterSeconds = Number.isFinite(retrySeconds) && retrySeconds > 0 ? retrySeconds : null;

    const code = envelope.error?.code ?? `HTTP_${response.status}`;
    const baseMessage =
      envelope.error?.message ??
      (response.status >= 500
        ? 'FOSTER authentication service is temporarily unavailable.'
        : 'Authentication request could not be completed.');
    const friendlyMessage =
      response.status === 429 && retryAfterSeconds
        ? `${baseMessage} Try again in ${retryAfterSeconds}s.`
        : baseMessage;

    throw new ApiClientError({
      statusCode: response.status,
      code,
      message: friendlyMessage,
      requestId: envelope.error?.request_id ?? responseRequestId,
      details: envelope.error?.details ?? [],
      isNetworkError: response.status === 502 || response.status === 504,
      retryAfterSeconds,
    });
  }

  return {
    data: parsedBody as T,
    requestId: responseRequestId,
  };
}
