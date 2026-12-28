import { spawn, type ChildProcess } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { chromium, type Browser } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const BACKEND_DIR = 'D:\\FOSTER\\foster-backend';
const PYTHON_EXE = path.join(BACKEND_DIR, '.venv', 'Scripts', 'python.exe');
const WEBSITE_DIR = 'D:\\FOSTER\\foster-website';
const VITE_BIN = path.join(WEBSITE_DIR, 'node_modules', 'vite', 'bin', 'vite.js');
const ARTIFACT_DIR =
  'C:\\Users\\ayen_\\.gemini\\antigravity\\brain\\c9d69601-0ae2-46e2-9ea9-3e12670e52d1';

const E2E_API_PORT = 8014;
const E2E_API_BASE = `http://127.0.0.1:${E2E_API_PORT}`;
const E2E_WEB_PORT = 5174;
const E2E_WEB_BASE = `http://127.0.0.1:${E2E_WEB_PORT}`;
const MAILPIT_API_BASE = 'http://127.0.0.1:8025';
const TEST_DB_URL =
  'postgresql+asyncpg://foster:foster_test_password@127.0.0.1:5433/foster_test';

interface MailpitListResponse {
  messages: {
    ID: string;
    Subject: string;
    To: { Address: string }[];
  }[];
}

interface MailpitMessageResponse {
  Text: string;
}

async function waitForHttpOk(url: string, timeoutMs = 25_000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Server still booting.
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for readiness endpoint: ${url}`);
}

async function waitForEmailBody(
  recipientEmail: string,
  subjectHint: string,
  timeoutMs = 15_000,
): Promise<string> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const listRes = await fetch(`${MAILPIT_API_BASE}/api/v1/messages`);
    if (listRes.ok) {
      const list = (await listRes.json()) as MailpitListResponse;
      const matches = list.messages.filter(
        (m) =>
          m.To.some((addr) => addr.Address.toLowerCase() === recipientEmail.toLowerCase()) &&
          m.Subject.toLowerCase().includes(subjectHint.toLowerCase()),
      );
      if (matches[0]) {
        const detailRes = await fetch(`${MAILPIT_API_BASE}/api/v1/message/${matches[0].ID}`);
        if (detailRes.ok) {
          const detail = (await detailRes.json()) as MailpitMessageResponse;
          if (detail.Text) return detail.Text;
        }
      }
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Timed out waiting for Mailpit email (${subjectHint}) to ${recipientEmail}`);
}

async function stopChildProcess(proc: ChildProcess | null): Promise<void> {
  if (!proc || proc.killed || proc.exitCode !== null) return;
  proc.kill('SIGTERM');
  await new Promise<void>((resolve) => {
    const timer = setTimeout(() => {
      if (proc.exitCode === null) proc.kill('SIGKILL');
      resolve();
    }, 3000);
    proc.once('exit', () => {
      clearTimeout(timer);
      resolve();
    });
  });
}

describe('FOSTER Website Authentication Portal Full-Stack Browser E2E', () => {
  let backendProc: ChildProcess | null = null;
  let webProc: ChildProcess | null = null;
  let browser: Browser | null = null;

  beforeAll(async () => {
    fs.mkdirSync(ARTIFACT_DIR, { recursive: true });

    backendProc = spawn(
      PYTHON_EXE,
      ['-m', 'uvicorn', 'app.main:app', '--host', '127.0.0.1', '--port', String(E2E_API_PORT)],
      {
        cwd: BACKEND_DIR,
        env: {
          ...process.env,
          APP_ENV: 'development',
          DATABASE_URL: TEST_DB_URL,
          TEST_DATABASE_URL: TEST_DB_URL,
          JWT_SECRET_KEY: 'e2e-website-auth-secret-key-with-plenty-entropy-2026',
          EMAIL_PROVIDER: 'smtp',
          SMTP_HOST: '127.0.0.1',
          SMTP_PORT: '1025',
          WEB_APP_URL: E2E_WEB_BASE,
          COOKIE_SECURE: 'false',
          COOKIE_SAMESITE: 'lax',
          CORS_ALLOW_ORIGINS: E2E_WEB_BASE,
          GOOGLE_CLIENT_ID: '',
          RATE_LIMIT_ENABLED: 'false',
        },
        stdio: 'ignore',
      },
    );

    webProc = spawn(
      process.execPath,
      [
        VITE_BIN,
        '--host',
        '127.0.0.1',
        '--port',
        String(E2E_WEB_PORT),
        '--strictPort',
        '--bypass-lock',
      ],
      {
        cwd: WEBSITE_DIR,
        env: {
          ...process.env,
          VITE_API_BASE_URL: E2E_API_BASE,
          VITE_SITE_URL: E2E_WEB_BASE,
          VITE_GOOGLE_CLIENT_ID: '',
          VITE_DESKTOP_DOWNLOAD_URL: '',
        },
        stdio: 'ignore',
      },
    );

    await Promise.all([
      waitForHttpOk(`${E2E_API_BASE}/ready`),
      waitForHttpOk(`${E2E_WEB_BASE}/`),
    ]);

    browser = await chromium.launch({ headless: true });
  }, 45_000);

  afterAll(async () => {
    if (browser) await browser.close();
    await stopChildProcess(webProc);
    await stopChildProcess(backendProc);
  });

  it('completes marketing nav, registration, Mailpit verification, HttpOnly cookie session persistence, recovery, and desktop parity', async () => {
    if (!browser) throw new Error('Playwright browser not initialized');

    const uid = `${Date.now()}`;
    const testEmail = `web.e2e.${uid}@example.com`;
    const initialPassword = `FosterWeb!${uid.slice(-4)}Aa`;
    const updatedPassword = `FosterWeb!${uid.slice(-4)}Bb`;
    const displayName = `Web E2E ${uid.slice(-4)}`;

    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await context.newPage();
    const pageErrors: string[] = [];
    const unexpectedRefreshUnauthorized: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('response', (res) => {
      if (res.url().includes('/api/v1/auth/web/refresh') && res.status() === 401) {
        unexpectedRefreshUnauthorized.push(`${res.status()} ${res.url()}`);
      }
    });

    try {
      // 1. Marketing homepage intact + Header Sign in navigates to Auth Portal
      await page.goto(`${E2E_WEB_BASE}/`, { waitUntil: 'domcontentloaded' });
      await page.getByRole('link', { name: 'Sign in' }).first().click();
      await page.getByRole('heading', { level: 1, name: 'Sign in to FOSTER' }).waitFor({
        timeout: 15_000,
      });
      await page.screenshot({ path: path.join(ARTIFACT_DIR, 'web-login.png') });

      // Protected route blocks signed-out access
      await page.goto(`${E2E_WEB_BASE}/auth/authenticated`, { waitUntil: 'domcontentloaded' });
      await page.getByRole('heading', { level: 1, name: 'Sign in to FOSTER' }).waitFor({
        timeout: 10_000,
      });

      // 2. Register via /auth/register
      await page.getByRole('link', { name: 'Create an account' }).click();
      await page
        .getByRole('heading', { level: 1, name: 'Create your FOSTER account' })
        .waitFor({ timeout: 10_000 });
      await page.getByLabel('Full name').fill(displayName);
      await page.getByLabel('Work or personal email').fill(testEmail);
      await page.getByLabel('Password', { exact: true }).fill(initialPassword);
      await page.getByLabel('Confirm password', { exact: true }).fill(initialPassword);
      await page.getByRole('checkbox').check();
      await page.screenshot({ path: path.join(ARTIFACT_DIR, 'web-register.png') });
      await page.getByRole('button', { name: 'Create Account' }).click();

      await page
        .getByRole('heading', { level: 1, name: 'Verify your FOSTER account' })
        .waitFor({ timeout: 15_000 });
      await page.screenshot({ path: path.join(ARTIFACT_DIR, 'web-verify-email.png') });

      // 3. Extract Web Link from Mailpit email & navigate to /auth/verify-email?token=...
      const verifyBody = await waitForEmailBody(testEmail, 'Verify your FOSTER account');
      const webLinkMatch = /Web Link:\s*(http:\/\/127\.0\.0\.1:5174\/auth\/verify-email\?token=([A-Za-z0-9_-]+))/.exec(
        verifyBody,
      );
      expect(webLinkMatch?.[1]).toBeTruthy();

      await page.goto(webLinkMatch![1], { waitUntil: 'domcontentloaded' });
      await page.getByRole('button', { name: 'Continue to Sign In' }).waitFor({
        timeout: 15_000,
      });
      await page.getByRole('button', { name: 'Continue to Sign In' }).click();

      // 4. Sign in cleanly and verify HttpOnly refresh cookie + empty web storage
      await page.getByLabel('Email address').fill(testEmail);
      await page.getByLabel('Password', { exact: true }).fill(initialPassword);
      await page.getByRole('button', { name: 'Sign In' }).click();

      await page
        .getByRole('heading', { level: 1, name: `Signed in as ${displayName}` })
        .waitFor({ timeout: 15_000 });
      await page.getByText(/Work inside FOSTER Desktop for Windows/i).waitFor();
      await page.screenshot({ path: path.join(ARTIFACT_DIR, 'web-authenticated.png') });

      // Confirm HttpOnly cookie exists in browser cookie jar but NOT readable by JS or localStorage
      const jsCookie = await page.evaluate(() => document.cookie);
      expect(jsCookie).not.toContain('foster_refresh_token');

      const jarCookies = await context.cookies(`${E2E_API_BASE}/api/v1/auth/web/refresh`);
      const refreshCookie = jarCookies.find((c) => c.name === 'foster_refresh_token');
      expect(refreshCookie).toBeDefined();
      expect(refreshCookie?.httpOnly).toBe(true);
      expect(refreshCookie?.path).toBe('/api/v1/auth/web');

      const storageCounts = await page.evaluate(() => ({
        local: window.localStorage.length,
        session: window.sessionStorage.length,
      }));
      expect(storageCounts).toEqual({ local: 0, session: 0 });

      // 5. Full browser page reload restores session automatically using HttpOnly cookie rotation
      await page.reload({ waitUntil: 'domcontentloaded' });
      await page
        .getByRole('heading', { level: 1, name: `Signed in as ${displayName}` })
        .waitFor({ timeout: 15_000 });

      // Visiting /auth/login while verified & signed in redirects back to /auth/authenticated
      await page.goto(`${E2E_WEB_BASE}/auth/login`, { waitUntil: 'domcontentloaded' });
      await page
        .getByRole('heading', { level: 1, name: `Signed in as ${displayName}` })
        .waitFor({ timeout: 15_000 });

      // 6. Sign out cleanly and verify protected route rejects
      await page.getByRole('button', { name: 'Sign Out' }).click();
      await page.getByRole('heading', { level: 1, name: 'Sign in to FOSTER' }).waitFor({
        timeout: 15_000,
      });
      await page.goto(`${E2E_WEB_BASE}/auth/authenticated`, { waitUntil: 'domcontentloaded' });
      await page.getByRole('heading', { level: 1, name: 'Sign in to FOSTER' }).waitFor({
        timeout: 10_000,
      });

      // 7. Forgot password + Reset password via Mailpit Web Link + Login with new password
      await page.getByRole('link', { name: 'Forgot password?' }).click();
      await page.getByRole('button', { name: 'Send Reset Instructions' }).waitFor({
        timeout: 10_000,
      });
      await page.getByLabel('Email address').fill(testEmail);
      await page.getByRole('button', { name: 'Send Reset Instructions' }).click();
      await page.getByText(/Recovery instructions sent/i).waitFor({ timeout: 10_000 });

      const resetBody = await waitForEmailBody(testEmail, 'Reset your FOSTER password');
      const resetLinkMatch = /Web Link:\s*(http:\/\/127\.0\.0\.1:5174\/auth\/reset-password\?token=([A-Za-z0-9_-]+))/.exec(
        resetBody,
      );
      expect(resetLinkMatch?.[1]).toBeTruthy();

      await page.goto(resetLinkMatch![1], { waitUntil: 'domcontentloaded' });
      await page.getByRole('heading', { level: 1, name: 'Set a new password' }).waitFor({
        timeout: 10_000,
      });
      await page.getByLabel('New password', { exact: true }).fill(updatedPassword);
      await page.getByLabel('Confirm new password', { exact: true }).fill(updatedPassword);
      await page.getByRole('button', { name: 'Update Password' }).click();

      await page.getByRole('heading', { level: 1, name: 'Sign in to FOSTER' }).waitFor({
        timeout: 15_000,
      });

      // Mobile responsive viewport check on /auth/login
      await page.setViewportSize({ width: 390, height: 844 });
      await page.waitForTimeout(150);
      const mobileOverflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }));
      expect(mobileOverflow.scrollWidth).toBeLessThanOrEqual(mobileOverflow.clientWidth);
      await page.screenshot({ path: path.join(ARTIFACT_DIR, 'web-mobile-login.png') });

      await page.getByLabel('Email address').fill(testEmail);
      await page.getByLabel('Password', { exact: true }).fill(updatedPassword);
      await page.getByRole('button', { name: 'Sign In' }).click();
      await page
        .getByRole('heading', { level: 1, name: `Signed in as ${displayName}` })
        .waitFor({ timeout: 15_000 });

      // 8. Desktop authentication contract remains 100% compatible for the same FOSTER account
      const desktopLoginRes = await fetch(`${E2E_API_BASE}/api/v1/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: testEmail,
          password: updatedPassword,
          device_name: 'FOSTER-Desktop-Compat-Check',
        }),
      });
      expect(desktopLoginRes.status).toBe(200);
      const desktopPayload = (await desktopLoginRes.json()) as {
        access_token: string;
        refresh_token: string;
        user: { email: string };
      };
      expect(desktopPayload.refresh_token).toBeTruthy();
      expect(desktopPayload.user.email).toBe(testEmail);

      expect(unexpectedRefreshUnauthorized).toEqual([]);
      expect(pageErrors).toEqual([]);
    } finally {
      await context.close();
    }
  }, 120_000);
});
