import './SectionHeading.css';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  headingAs?: 'h1' | 'h2' | 'h3';
  inverse?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  headingAs: HeadingTag = 'h2',
  inverse = false,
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

  return (
    <div className={classes}>
      {eyebrow ? <p className="section-heading__eyebrow">{eyebrow}</p> : null}
      <HeadingTag className="section-heading__title">{title}</HeadingTag>
      {description ? (
        <p className="section-heading__description">{description}</p>
      ) : null}
    </div>
  );
}
