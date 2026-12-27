import { AlertCircle } from 'lucide-react';
import './AuthErrorMessage.css';

export interface AuthErrorMessageProps {
  title?: string;
  message: string;
  requestId?: string | null;
}

export function AuthErrorMessage({ title, message, requestId }: AuthErrorMessageProps) {
  return (
    <div className="foster-auth-alert foster-auth-alert--error" role="alert">
      <div className="foster-auth-alert__icon">
        <AlertCircle size={16} strokeWidth={1.85} aria-hidden="true" />
      </div>
      <div className="foster-auth-alert__body">
        {title ? <p className="foster-auth-alert__title">{title}</p> : null}
        <p className="foster-auth-alert__text">{message}</p>
        {requestId ? (
          <p className="foster-auth-alert__ref">Reference ID: {requestId}</p>
        ) : null}
      </div>
    </div>
  );
}
