import { useCallback, useEffect, useRef } from 'react';
import type {
  AriaAttributes,
  ButtonHTMLAttributes,
  HTMLAttributeAnchorTarget,
  HTMLAttributes,
  MouseEvent,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from 'react';
import { Link } from 'react-router-dom';
import { prefersReducedMotion } from '../../animations/animationUtils';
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
  onPointerMove,
  onPointerLeave,
  tabIndex,
  role,
  ...sharedProps
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      onPointerMove?.(event);

      if (
        isDisabled ||
        event.pointerType !== 'mouse' ||
        prefersReducedMotion()
      ) {
        return;
      }

      const targetEl = event.currentTarget;
      const clientX = event.clientX;
      const clientY = event.clientY;

      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = window.requestAnimationFrame(() => {
        const rect = targetEl.getBoundingClientRect();
        targetEl.style.setProperty('--btn-cursor-x', `${clientX - rect.left}px`);
        targetEl.style.setProperty('--btn-cursor-y', `${clientY - rect.top}px`);
        targetEl.style.setProperty('--btn-cursor-active', '1');
        rafRef.current = null;
      });
    },
    [isDisabled, onPointerMove],
  );

  const handlePointerLeave = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      onPointerLeave?.(event);

      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }

      event.currentTarget.style.setProperty('--btn-cursor-active', '0');
    },
    [onPointerLeave],
  );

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
      <span className="foster-button__content">
        {iconPosition === 'left' ? iconNode : null}
        <span className="foster-button__label">{children}</span>
        {iconPosition === 'right' ? iconNode : null}
      </span>
      <span className="foster-button__spinner-wrap" aria-hidden="true">
        <span className="foster-button__spinner" />
      </span>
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
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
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
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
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
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      name={name}
      value={value}
      form={form}
      {...sharedProps}
    >
      {content}
    </button>
  );
}
