import type { ReactNode } from 'react';
import { TextMotion } from '../TextMotion/TextMotion';
import type { TextMotionTrigger } from '../TextMotion/TextMotion';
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
  /** Optional explicit text motion trigger; hero H1 sections mount immediately while below-fold headings trigger on scroll */
  motionTrigger?: TextMotionTrigger;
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
  motionTrigger,
  id,
  className = '',
}: SectionHeadingProps) {
  const resolvedTrigger: TextMotionTrigger =
    motionTrigger ?? (HeadingTag === 'h1' ? 'mount' : 'inView');
  const shouldReplay = resolvedTrigger !== 'mount';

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
      {eyebrow ? (
        <TextMotion
          as="p"
          variant="eyebrow"
          trigger={resolvedTrigger}
          replay={shouldReplay}
          className="section-heading__eyebrow"
        >
          {eyebrow}
        </TextMotion>
      ) : null}
      <TextMotion
        as={HeadingTag}
        id={id}
        variant="heading"
        trigger={resolvedTrigger}
        delay={resolvedTrigger === 'mount' ? 0.04 : 0.05}
        replay={shouldReplay}
        className={titleClasses}
      >
        {title}
      </TextMotion>
      {description ? (
        <TextMotion
          as="p"
          variant="paragraph"
          trigger={resolvedTrigger}
          delay={resolvedTrigger === 'mount' ? 0.14 : 0.12}
          replay={shouldReplay}
          className="section-heading__description"
        >
          {description}
        </TextMotion>
      ) : null}
    </div>
  );
}
