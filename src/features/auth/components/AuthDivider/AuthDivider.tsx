import './AuthDivider.css';

export interface AuthDividerProps {
  label?: string;
}

export function AuthDivider({ label = 'or' }: AuthDividerProps) {
  return (
    <div className="foster-auth-divider" role="separator" aria-label={label}>
      <span className="foster-auth-divider__line" aria-hidden="true" />
      <span className="foster-auth-divider__text">{label}</span>
      <span className="foster-auth-divider__line" aria-hidden="true" />
    </div>
  );
}
