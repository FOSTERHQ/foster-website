import { useId } from 'react';
import type { InputHTMLAttributes } from 'react';
import { AlertCircle } from 'lucide-react';
import './AuthInput.css';

export interface AuthInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  label: string;
  error?: string | null;
  helperText?: string;
}

export function AuthInput({
  label,
  error,
  helperText,
  className = '',
  disabled = false,
  ...inputProps
}: AuthInputProps) {
  const inputId = useId();
  const feedbackId = useId();
  const hasFeedback = Boolean(error || helperText);

  return (
    <div className={['foster-auth-field', className].filter(Boolean).join(' ')}>
      <label htmlFor={inputId} className="foster-auth-field__label">
        {label}
      </label>

      <input
        id={inputId}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={hasFeedback ? feedbackId : undefined}
        className={[
          'foster-auth-field__input',
          error ? 'is-error' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        {...inputProps}
      />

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
