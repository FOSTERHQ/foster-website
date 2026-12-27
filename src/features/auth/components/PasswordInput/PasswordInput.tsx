import { useId, useState } from 'react';
import type { InputHTMLAttributes } from 'react';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';
import '../AuthInput/AuthInput.css';
import './PasswordInput.css';

export interface PasswordInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'type'> {
  label: string;
  error?: string | null;
  helperText?: string;
}

export function PasswordInput({
  label,
  error,
  helperText,
  className = '',
  disabled = false,
  ...inputProps
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  const inputId = useId();
  const feedbackId = useId();
  const hasFeedback = Boolean(error || helperText);

  return (
    <div className={['foster-auth-field', className].filter(Boolean).join(' ')}>
      <label htmlFor={inputId} className="foster-auth-field__label">
        {label}
      </label>

      <div className="foster-password-wrap">
        <input
          id={inputId}
          type={visible ? 'text' : 'password'}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={hasFeedback ? feedbackId : undefined}
          className={[
            'foster-auth-field__input',
            'foster-password-wrap__input',
            error ? 'is-error' : '',
          ]
            .filter(Boolean)
            .join(' ')}
          {...inputProps}
        />
        <button
          type="button"
          className="foster-password-wrap__toggle"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? `Hide ${label}` : `Show ${label}`}
          aria-pressed={visible}
          disabled={disabled}
        >
          {visible ? (
            <EyeOff size={16} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      {error ? (
        <p id={feedbackId} className="foster-auth-field__error" role="alert">
          <AlertCircle size={13} strokeWidth={1.75} aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : helperText ? (
        <p id={feedbackId} className="foster-auth-field__helper">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
