import { useCallback, useEffect, useRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { prefersReducedMotion } from '../../animations/animationUtils';
import { gsap } from '../../animations/gsapConfig';
import './TiltCard.css';

export type TiltCardElement = 'div' | 'aside' | 'article' | 'section';
export type TiltCardSurfaceTone = 'obsidian' | 'dark' | 'light';

export interface TiltCardProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Semantic wrapper element rendered as the 3D perspective stage */
  as?: TiltCardElement;
  /** Content rendered inside the tilted 3D card surface */
  children: ReactNode;
  /** Class name applied to the inner 3D card element */
  className?: string;
  /** Class name applied to the outer perspective stage wrapper */
  stageClassName?: string;
  /** Visual surface preset matching FOSTER's monochrome system */
  surfaceTone?: TiltCardSurfaceTone;
  /** Maximum X-axis rotation (deg) */
  maxTiltX?: number;
  /** Maximum Y-axis rotation (deg) */
  maxTiltY?: number;
  /** Subtle XY translation shift (px) on hover */
  maxShift?: number;
  /** Hover elevation zoom factor (1.018 default) */
  hoverScale?: number;
  /** Disable pointer tilt interaction explicitly */
  disabled?: boolean;
}

export function TiltCard({
  as = 'div',
  children,
  className = '',
  stageClassName = '',
  surfaceTone = 'obsidian',
  maxTiltX = 11,
  maxTiltY = 14,
  maxShift = 7,
  hoverScale = 1.018,
  disabled = false,
  ...stageProps
}: TiltCardProps) {
  const stageRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const setStageNode = useCallback((node: HTMLElement | null) => {
    stageRef.current = node;
  }, []);

  useEffect(() => {
    const stageEl = stageRef.current;
    const cardEl = cardRef.current;

    if (
      !stageEl ||
      !cardEl ||
      disabled ||
      prefersReducedMotion() ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    const rotateXTo = gsap.quickTo(cardEl, 'rotationX', {
      duration: 0.24,
      ease: 'power2.out',
    });
    const rotateYTo = gsap.quickTo(cardEl, 'rotationY', {
      duration: 0.24,
      ease: 'power2.out',
    });
    const xTo = gsap.quickTo(cardEl, 'x', {
      duration: 0.28,
      ease: 'power2.out',
    });
    const yTo = gsap.quickTo(cardEl, 'y', {
      duration: 0.28,
      ease: 'power2.out',
    });
    const scaleXTo = gsap.quickTo(cardEl, 'scaleX', {
      duration: 0.28,
      ease: 'power2.out',
    });
    const scaleYTo = gsap.quickTo(cardEl, 'scaleY', {
      duration: 0.28,
      ease: 'power2.out',
    });

    let frameId: number | null = null;
    let pointerClientX = 0;
    let pointerClientY = 0;

    const updateCardFrame = () => {
      const rect = stageEl.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        frameId = null;
        return;
      }

      const relX = Math.min(
        Math.max((pointerClientX - rect.left) / rect.width, 0),
        1,
      );
      const relY = Math.min(
        Math.max((pointerClientY - rect.top) / rect.height, 0),
        1,
      );

      const normX = relX - 0.5;
      const normY = relY - 0.5;

      rotateXTo(-normY * 2 * maxTiltX);
      rotateYTo(normX * 2 * maxTiltY);
      xTo(normX * 2 * maxShift);
      yTo(normY * 2 * maxShift);
      scaleXTo(hoverScale);
      scaleYTo(hoverScale);

      cardEl.style.setProperty('--card-glare-x', `${(relX * 100).toFixed(2)}%`);
      cardEl.style.setProperty('--card-glare-y', `${(relY * 100).toFixed(2)}%`);
      cardEl.style.setProperty('--card-glare-active', '1');
      cardEl.style.setProperty(
        '--card-shadow-x',
        `${(-normX * 42).toFixed(1)}px`,
      );
      cardEl.style.setProperty(
        '--card-shadow-y',
        `${(26 - normY * 28).toFixed(1)}px`,
      );

      frameId = null;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointerClientX = event.clientX;
      pointerClientY = event.clientY;

      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateCardFrame);
      }
    };

    const handlePointerLeave = () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }

      rotateXTo(0);
      rotateYTo(0);
      xTo(0);
      yTo(0);
      scaleXTo(1);
      scaleYTo(1);

      cardEl.style.setProperty('--card-glare-active', '0');
      cardEl.style.setProperty('--card-shadow-x', '0px');
      cardEl.style.setProperty('--card-shadow-y', '24px');
    };

    stageEl.addEventListener('pointermove', handlePointerMove);
    stageEl.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      stageEl.removeEventListener('pointermove', handlePointerMove);
      stageEl.removeEventListener('pointerleave', handlePointerLeave);
      gsap.killTweensOf(cardEl);
      gsap.set(cardEl, { clearProps: 'transform' });
      cardEl.style.removeProperty('--card-glare-active');
      cardEl.style.removeProperty('--card-shadow-x');
      cardEl.style.removeProperty('--card-shadow-y');
    };
  }, [disabled, hoverScale, maxShift, maxTiltX, maxTiltY]);

  const StageTag = as;
  const stageClasses = ['tilt-card__stage', stageClassName]
    .filter(Boolean)
    .join(' ');
  const cardClasses = [
    'tilt-card',
    `tilt-card--tone-${surfaceTone}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <StageTag ref={setStageNode} className={stageClasses} {...stageProps}>
      <div ref={cardRef} className={cardClasses}>
        <div className="tilt-card__surface" aria-hidden="true">
          <span className="tilt-card__texture" />
          <span className="tilt-card__glare" />
          <span className="tilt-card__rim" />
        </div>
        {children}
      </div>
    </StageTag>
  );
}
