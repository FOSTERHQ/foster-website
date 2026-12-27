import { CheckCircle2 } from 'lucide-react';
import './AuthSuccessMessage.css';

export interface AuthSuccessMessageProps {
  title?: string;
  message: string;
}

export function AuthSuccessMessage({ title, message }: AuthSuccessMessageProps) {
  return (
    <div className="foster-auth-success" role="status" aria-live="polite">
      <div className="foster-auth-success__icon">
        <CheckCircle2 size={16} strokeWidth={1.85} aria-hidden="true" />
      </div>
      <div className="foster-auth-success__body">
        {title ? <p className="foster-auth-success__title">{title}</p> : null}
        <p className="foster-auth-success__text">{message}</p>
      </div>
    </div>
  );
}
