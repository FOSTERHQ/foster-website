export interface DesktopHandoffParams {
  codeChallenge: string;
  codeChallengeMethod: 'S256';
  state: string;
  callbackPort: number;
}

const PKCE_CHALLENGE_RE = /^[A-Za-z0-9_-]{43,128}$/;
const DESKTOP_STATE_RE = /^[A-Za-z0-9._~-]{16,128}$/;

export function parseDesktopHandoffParams(search: string): DesktopHandoffParams | null {
  if (!search) return null;
  const params = new URLSearchParams(search);
  if (params.get('desktop_auth') !== '1') return null;

  const codeChallenge = (params.get('code_challenge') ?? '').trim();
  const method = (params.get('code_challenge_method') ?? 'S256').trim();
  const state = (params.get('state') ?? '').trim();
  const portRaw = (params.get('callback_port') ?? '').trim();
  const callbackPort = Number(portRaw);

  if (method !== 'S256') return null;
  if (!PKCE_CHALLENGE_RE.test(codeChallenge)) return null;
  if (!DESKTOP_STATE_RE.test(state)) return null;
  if (!Number.isInteger(callbackPort) || callbackPort < 1024 || callbackPort > 65535) {
    return null;
  }

  return {
    codeChallenge,
    codeChallengeMethod: 'S256',
    state,
    callbackPort,
  };
}

export function appendDesktopHandoffQuery(
  targetPath: string,
  handoff: DesktopHandoffParams | null,
): string {
  if (!handoff) return targetPath;
  const [pathname, existingQuery] = targetPath.split('?', 2);
  const params = new URLSearchParams(existingQuery ?? '');
  params.set('desktop_auth', '1');
  params.set('code_challenge', handoff.codeChallenge);
  params.set('code_challenge_method', handoff.codeChallengeMethod);
  params.set('state', handoff.state);
  params.set('callback_port', String(handoff.callbackPort));
  return `${pathname}?${params.toString()}`;
}

export function buildDesktopCallbackUrl(
  callbackPort: number,
  code: string,
  state: string,
): string {
  const url = new URL(`http://127.0.0.1:${callbackPort}/callback`);
  url.searchParams.set('code', code);
  url.searchParams.set('state', state);
  return url.toString();
}

export function buildDesktopProtocolUrl(code: string, state: string): string {
  const params = new URLSearchParams({ code, state });
  return `foster://auth/callback?${params.toString()}`;
}
