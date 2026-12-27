import { Link } from 'react-router-dom';
import './AuthFooter.css';

export interface AuthFooterProps {
  prompt: string;
  linkLabel: string;
  to: string;
}

export function AuthFooter({ prompt, linkLabel, to }: AuthFooterProps) {
  return (
    <div className="foster-auth-footer">
      <p className="foster-auth-footer__text">
        <span>{prompt} </span>
        <Link to={to} className="foster-auth-footer__link">
          {linkLabel}
        </Link>
      </p>
    </div>
  );
}
