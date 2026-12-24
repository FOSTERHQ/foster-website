import type { ElementType, ReactNode } from 'react';
import './Container.css';

export interface ContainerProps {
  children: ReactNode;
  size?: 'default' | 'narrow' | 'wide';
  as?: ElementType;
  className?: string;
}

export function Container({
  children,
  size = 'default',
  as: Component = 'div',
  className = '',
}: ContainerProps) {
  const classes = ['foster-container', `foster-container--${size}`, className]
    .filter(Boolean)
    .join(' ');

  return <Component className={classes}>{children}</Component>;
}
