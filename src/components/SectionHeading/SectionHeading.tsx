import type { ReactNode } from 'react';
import './SectionHeading.css';

export type SectionHeadingAlign = 'left' | 'center' | 'right';
export type SectionHeadingTag = 'h1' | 'h2' | 'h3' | 'h4';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: SectionHeadingAlign;
  headingAs?: SectionHeadingTag;
  titleSize?: 'default' | 'display';
  inverse?: boolean;
  id?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  headingAs: HeadingTag = 'h2',
  titleSize = 'default',
  inverse = false,
  id,
  className = '',
}: SectionHeadingProps) {
  const classes = [
    'section-heading',
    `section-heading--${align}`,
    inverse ? 'section-heading--inverse' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const titleClasses = [
    'section-heading__title',
    titleSize === 'display' ? 'text-display' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      {eyebrow ? <p className="section-heading__eyebrow">{eyebrow}</p> : null}
      <HeadingTag id={id} className={titleClasses}>
        {title}
      </HeadingTag>
      {description ? (
        <p className="section-heading__description">{description}</p>
      ) : null}
    </div>
  );
}
