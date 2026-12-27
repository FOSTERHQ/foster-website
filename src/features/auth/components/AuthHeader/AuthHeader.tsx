import { Logo } from '../../../../components/Logo/Logo';
import './AuthHeader.css';

export interface AuthHeaderProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
}

export function AuthHeader({ title, subtitle, eyebrow }: AuthHeaderProps) {
  return (
    <header className="foster-auth-header">
      <div className="foster-auth-header__mark" aria-hidden="true">
        <Logo variant="symbol" size="sm" alt="" />
      </div>
      {eyebrow ? <span className="foster-auth-header__eyebrow">{eyebrow}</span> : null}
      <h1 className="foster-auth-header__title">{title}</h1>
      {subtitle ? <p className="foster-auth-header__subtitle">{subtitle}</p> : null}
    </header>
  );
}
