import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import './Container.css';

export type ContainerSize = 'default' | 'standard' | 'narrow' | 'wide';

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  size?: ContainerSize;
  as?: ElementType;
  className?: string;
}

export function Container({
  children,
  size = 'default',
  as: Component = 'div',
  className = '',
  ...rest
}: ContainerProps) {
  const normalizedSize = size === 'standard' ? 'default' : size;

  const classes = [
    'foster-container',
    `foster-container--${normalizedSize}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} {...rest}>
      {children}
    </Component>
  );
}
