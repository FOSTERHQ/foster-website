import type { ReactNode } from 'react';
import './AuthCard.css';

export interface AuthCardProps {
  children: ReactNode;
  size?: 'md' | 'lg';
  className?: string;
}

export function AuthCard({ children, size = 'md', className = '' }: AuthCardProps) {
  return (
    <section
      className={['foster-auth-card', `foster-auth-card--${size}`, className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </section>
  );
}
