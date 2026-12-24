import type {
  AriaAttributes,
  ButtonHTMLAttributes,
  HTMLAttributeAnchorTarget,
  HTMLAttributes,
  MouseEvent,
  ReactNode,
} from 'react';
import { Link } from 'react-router-dom';
import './Button.css';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'dark'
  | 'light';

export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonIconPosition = 'left' | 'right';

export interface ButtonProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'>,
    AriaAttributes {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  iconPosition?: ButtonIconPosition;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  to?: string;
  href?: string;
  target?: HTMLAttributeAnchorTarget;
  rel?: string;
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
  name?: string;
  value?: string;
  form?: string;
  className?: string;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  fullWidth = false,
  to,
  href,
  target,
  rel,
  type = 'button',
  name,
  value,
  form,
  className = '',
  onClick,
  tabIndex,
  role,
  ...sharedProps
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const classes = [
    'foster-button',
    `foster-button--${variant}`,
    `foster-button--${size}`,
    fullWidth ? 'foster-button--full' : '',
    loading ? 'is-loading' : '',
    isDisabled ? 'is-disabled' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const iconNode = icon ? (
    <span className="foster-button__icon" aria-hidden="true">
      {icon}
    </span>
  ) : null;

  const content = (
    <>
      {loading ? (
        <span className="foster-button__spinner" aria-hidden="true" />
      ) : iconPosition === 'left' ? (
        iconNode
      ) : null}
      <span className="foster-button__label">{children}</span>
      {!loading && iconPosition === 'right' ? iconNode : null}
    </>
  );

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isDisabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  if (to) {
    return (
      <Link
        to={to}
        className={classes}
        role={role}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        tabIndex={isDisabled ? -1 : tabIndex}
        onClick={handleLinkClick}
        {...sharedProps}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    const resolvedRel =
      rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined);

    return (
      <a
        href={isDisabled ? undefined : href}
        target={target}
        rel={resolvedRel}
        className={classes}
        role={isDisabled ? 'link' : role}
        aria-disabled={isDisabled || undefined}
        aria-busy={loading || undefined}
        tabIndex={isDisabled ? -1 : tabIndex}
        onClick={handleLinkClick}
        {...sharedProps}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      role={role}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      tabIndex={tabIndex}
      onClick={onClick}
      name={name}
      value={value}
      form={form}
      {...sharedProps}
    >
      {content}
    </button>
  );
}
