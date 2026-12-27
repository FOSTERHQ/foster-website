import { AuthCard } from '../AuthCard';
import './AuthLoadingState.css';

export interface AuthLoadingStateProps {
  title?: string;
  description?: string;
}

export function AuthLoadingState({
  title = 'Loading authentication',
  description = 'Please wait a moment.',
}: AuthLoadingStateProps) {
  return (
    <AuthCard>
      <div className="foster-auth-loading" role="status" aria-live="polite">
        <span className="foster-auth-loading__spinner" aria-hidden="true" />
        <p className="foster-auth-loading__title">{title}</p>
        <p className="foster-auth-loading__desc">{description}</p>
      </div>
    </AuthCard>
  );
}
