import { useEffect, useRef, useState } from 'react';
import { getGoogleClientId } from '../../services/apiClient';
import {
  loadGoogleIdentityServices,
  type GoogleCredentialResponse,
} from '../../services/googleAuthService';
import './GoogleAuthButton.css';

export interface GoogleAuthButtonProps {
  mode: 'login' | 'register' | 'link';
  onCredential: (idToken: string) => Promise<void> | void;
  onError?: (message: string) => void;
  disabled?: boolean;
  clientIdOverride?: string | null;
}

export function GoogleAuthButton({
  mode,
  onCredential,
  onError,
  disabled = false,
  clientIdOverride,
}: GoogleAuthButtonProps) {
  const clientId = clientIdOverride !== undefined ? clientIdOverride : getGoogleClientId();
  const containerRef = useRef<HTMLDivElement>(null);
  const onCredentialRef = useRef(onCredential);
  const onErrorRef = useRef(onError);
  const [loadState, setLoadState] = useState<'idle' | 'loading' | 'ready' | 'error'>(
    clientId ? 'loading' : 'idle',
  );
  const [scriptError, setScriptError] = useState<string | null>(null);

  useEffect(() => {
    onCredentialRef.current = onCredential;
    onErrorRef.current = onError;
  }, [onCredential, onError]);

  useEffect(() => {
    if (!clientId) {
      return;
    }

    let cancelled = false;

    void loadGoogleIdentityServices()
      .then((gis) => {
        if (cancelled || !containerRef.current) return;
        const handleResponse = (response: GoogleCredentialResponse) => {
          if (!response.credential) {
            const msg = 'Google did not return an identity credential.';
            setScriptError(msg);
            onErrorRef.current?.(msg);
            return;
          }
          void onCredentialRef.current(response.credential);
        };

        gis.initialize({
          client_id: clientId,
          callback: handleResponse,
          auto_select: false,
          cancel_on_tap_outside: true,
          ux_mode: 'popup',
        });

        containerRef.current.innerHTML = '';
        gis.renderButton(containerRef.current, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          text:
            mode === 'register'
              ? 'signup_with'
              : mode === 'link'
                ? 'continue_with'
                : 'signin_with',
          shape: 'rectangular',
          logo_alignment: 'center',
          width: Math.min(360, containerRef.current.offsetWidth || 360),
        });
        setScriptError(null);
        setLoadState('ready');
      })
      .catch((err) => {
        if (cancelled) return;
        const msg =
          err instanceof Error
            ? err.message
            : 'Unable to load Google sign-in services.';
        setScriptError(msg);
        setLoadState('error');
        onErrorRef.current?.(msg);
      });

    return () => {
      cancelled = true;
    };
  }, [clientId, mode]);

  if (!clientId) {
    return (
      <div className="foster-google-unconfigured" role="note">
        <p className="foster-google-unconfigured__title">Google Sign-In Not Configured</p>
        <p className="foster-google-unconfigured__desc">
          Set <code>VITE_GOOGLE_CLIENT_ID</code> and backend <code>GOOGLE_CLIENT_ID</code> to enable
          Google Identity Services in this environment.
        </p>
      </div>
    );
  }

  return (
    <div
      className={['foster-google-wrap', disabled ? 'is-disabled' : ''].filter(Boolean).join(' ')}
    >
      {loadState === 'loading' ? (
        <div className="foster-google-loading" aria-live="polite">
          Loading Google sign-in...
        </div>
      ) : null}

      <div
        ref={containerRef}
        className="foster-google-slot"
        aria-busy={loadState === 'loading'}
      />

      {loadState === 'error' && scriptError ? (
        <p className="foster-google-error" role="alert">
          {scriptError}
        </p>
      ) : null}
    </div>
  );
}
