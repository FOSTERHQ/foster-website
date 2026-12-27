import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  LogOut,
  Monitor,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '../../../../components/Button/Button';
import { siteConfig } from '../../../../constants/siteConfig';
import { AuthCard } from '../../components/AuthCard';
import { AuthErrorMessage } from '../../components/AuthErrorMessage';
import { AuthHeader } from '../../components/AuthHeader';
import { AuthSuccessMessage } from '../../components/AuthSuccessMessage';
import { GoogleAuthButton } from '../../components/GoogleAuthButton';
import { useAuth } from '../../hooks/useAuth';
import { ApiClientError } from '../../services/apiClient';
import '../../styles/auth.css';
import './Authenticated.css';

export function Authenticated() {
  const {
    user,
    identities,
    googleClientId,
    desktopDownloadUrl,
    linkGoogleAccount,
    logout,
  } = useAuth();

  const [signingOut, setSigningOut] = useState(false);
  const [linking, setLinking] = useState(false);
  const [linkSuccess, setLinkSuccess] = useState<string | null>(null);
  const [linkError, setLinkError] = useState<{
    message: string;
    requestId?: string | null;
  } | null>(null);

  if (!user) return null;

  const hasGoogleLinked = Boolean(
    identities?.identities.some((item) => item.provider === 'google'),
  );

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await logout();
    } finally {
      setSigningOut(false);
    }
  };

  const handleLinkGoogle = async (idToken: string) => {
    setLinkError(null);
    setLinkSuccess(null);
    setLinking(true);
    try {
      await linkGoogleAccount(idToken);
      setLinkSuccess('Google sign-in has been connected to your FOSTER account.');
    } catch (err) {
      if (err instanceof ApiClientError) {
        setLinkError({
          message: err.message,
          requestId: err.requestId,
        });
      } else {
        setLinkError({
          message: err instanceof Error ? err.message : 'Unable to link Google account.',
        });
      }
    } finally {
      setLinking(false);
    }
  };

  return (
    <AuthCard size="lg">
      <AuthHeader
        eyebrow="Account Access Confirmed"
        title={`Signed in as ${user.displayName}`}
        subtitle="Your FOSTER identity is active and verified."
      />

      <div className="foster-auth-account-panel">
        <div className="foster-auth-account-panel__row">
          <div className="foster-auth-account-panel__meta">
            <span className="foster-auth-account-panel__label">Account Email</span>
            <span className="foster-auth-account-panel__value">{user.email}</span>
            {user.username ? (
              <span className="foster-auth-account-panel__sub">@{user.username}</span>
            ) : null}
          </div>
          <span className="foster-auth-account-panel__badge">
            <CheckCircle2 size={14} strokeWidth={2} aria-hidden="true" />
            <span>Verified</span>
          </span>
        </div>

        <div className="foster-auth-account-panel__methods">
          <span className="foster-auth-account-panel__label">Connected Sign-In Methods</span>
          <div className="foster-auth-account-panel__chips">
            {identities?.hasPassword !== false ? (
              <span className="foster-auth-chip">
                <ShieldCheck size={13} strokeWidth={1.75} aria-hidden="true" />
                <span>Email &amp; Password</span>
              </span>
            ) : null}
            {identities?.identities.map((id) => (
              <span key={id.provider} className="foster-auth-chip foster-auth-chip--solid">
                <span>Google ({id.providerEmail})</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {linkSuccess ? <AuthSuccessMessage title="Account updated" message={linkSuccess} /> : null}
      {linkError ? (
        <AuthErrorMessage
          title="Could not connect Google"
          message={linkError.message}
          requestId={linkError.requestId}
        />
      ) : null}

      {!hasGoogleLinked && googleClientId ? (
        <div className="foster-auth-link-box">
          <p className="foster-auth-link-box__title">Connect Google Sign-In</p>
          <p className="foster-auth-link-box__desc">
            Optionally link your verified Google account using matching email{' '}
            <strong>{user.email}</strong>.
          </p>
          <GoogleAuthButton
            mode="link"
            clientIdOverride={googleClientId}
            disabled={linking}
            onCredential={handleLinkGoogle}
            onError={(msg) => setLinkError({ message: msg })}
          />
        </div>
      ) : null}

      <div className="foster-auth-desktop-notice">
        <div className="foster-auth-desktop-notice__icon" aria-hidden="true">
          <Monitor size={18} strokeWidth={1.75} />
        </div>
        <div className="foster-auth-desktop-notice__copy">
          <p className="foster-auth-desktop-notice__title">
            Work inside FOSTER Desktop for Windows
          </p>
          <p className="foster-auth-desktop-notice__desc">
            Direct messages, message requests, organizations, workspaces, teams, and channels
            operate through the FOSTER Windows desktop application rather than the marketing web
            portal. Sign in to the desktop application using your verified FOSTER account.
          </p>
        </div>
      </div>

      <div className="foster-auth-authenticated-actions">
        {desktopDownloadUrl ? (
          <Button
            href={desktopDownloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            fullWidth
            icon={<Download size={15} strokeWidth={1.75} aria-hidden="true" />}
          >
            Download FOSTER for Windows
          </Button>
        ) : (
          <Button
            to={siteConfig.routes.download}
            variant="primary"
            fullWidth
            icon={<ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />}
            iconPosition="right"
          >
            View FOSTER Desktop Availability
          </Button>
        )}

        <div className="foster-auth-authenticated-actions__secondary">
          <Button to={siteConfig.routes.home} variant="outline" fullWidth>
            Return to Website
          </Button>
          <Button
            type="button"
            variant="ghost"
            fullWidth
            loading={signingOut}
            icon={<LogOut size={14} strokeWidth={1.75} aria-hidden="true" />}
            onClick={() => void handleSignOut()}
          >
            Sign Out
          </Button>
        </div>
      </div>
    </AuthCard>
  );
}
