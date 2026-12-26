import {
  Fragment,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import { prefersReducedMotion } from '../../animations/animationUtils';
import { gsap, ScrollTrigger } from '../../animations/gsapConfig';
import './TextMotion.css';

export type TextMotionVariant = 'focus' | 'heading' | 'paragraph' | 'eyebrow';
export type TextMotionElement =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'p'
  | 'span'
  | 'div';
export type TextMotionTrigger = 'inView' | 'mount';

export interface TextMotionProps {
  /** Text (or inline ReactNode fallback) to animate */
  children: ReactNode;
  /** Semantic HTML tag rendered as root container */
  as?: TextMotionElement;
  /** Preset recipe: heading ('focus' #7 char reveal), paragraph (word glide), or eyebrow */
  variant?: TextMotionVariant;
  /** 'inView' triggers cleanly via ScrollTrigger while scrolling; 'mount' runs on entry */
  trigger?: TextMotionTrigger;
  /** Optional stagger delay in seconds */
  delay?: number;
  /** Replay smoothly if scrolled completely out below viewport and re-entered */
  replay?: boolean;
  /** Forwarded element ID */
  id?: string;
  /** Forwarded class names matching section typography */
  className?: string;
}

interface ParsedLine {
  tokens: Array<{
    text: string;
    isSpace: boolean;
    chars?: string[];
  }>;
}

function isConstrainedHardware(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (nav.connection?.saveData) return true;
  if (
    typeof nav.hardwareConcurrency === 'number' &&
    nav.hardwareConcurrency > 0 &&
    nav.hardwareConcurrency <= 4
  ) {
    return true;
  }
  if (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4) {
    return true;
  }
  return false;
}

function tokenizeText(
  text: string,
  mode: 'character' | 'word' | 'none',
): ParsedLine[] {
  if (mode === 'none') {
    return [];
  }

  return text.split('\n').map((line) => {
    const parts = line.split(/(\s+)/).filter((part) => part.length > 0);
    return {
      tokens: parts.map((part) => {
        const isSpace = /^\s+$/.test(part);
        if (isSpace) {
          return { text: part, isSpace: true };
        }
        if (mode === 'character') {
          return { text: part, isSpace: false, chars: Array.from(part) };
        }
        return { text: part, isSpace: false };
      }),
    };
  });
}

export function TextMotion({
  children,
  as = 'p',
  variant = 'focus',
  trigger = 'inView',
  delay = 0,
  replay = true,
  id,
  className = '',
}: TextMotionProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const setRootNode = useCallback((node: HTMLElement | null) => {
    rootRef.current = node;
  }, []);

  const [reducedMotion, setReducedMotion] = useState(() =>
    prefersReducedMotion(),
  );

  const [scrollReady, setScrollReady] = useState(
    () =>
      trigger === 'mount' ||
      reducedMotion ||
      typeof IntersectionObserver === 'undefined',
  );
  const enterImmediatelyRef = useRef(trigger === 'mount');

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function'
    ) {
      return;
    }

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const isActivated = trigger === 'mount' || reducedMotion || scrollReady;

  useEffect(() => {
    if (isActivated) {
      return;
    }

    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            enterImmediatelyRef.current =
              entry.boundingClientRect.top < window.innerHeight * 0.99;
            observer.disconnect();
            setScrollReady(true);
            break;
          }
        }
      },
      { rootMargin: '280px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isActivated]);

  const isPlainText =
    typeof children === 'string' || typeof children === 'number';
  const plainText = isPlainText ? String(children) : undefined;

  const isFocusVariant = variant === 'focus' || variant === 'heading';
  const splitMode: 'character' | 'word' | 'none' =
    reducedMotion || !isPlainText || !isActivated
      ? 'none'
      : isFocusVariant
        ? 'character'
        : variant === 'paragraph'
          ? 'word'
          : 'none';

  const parsedLines = useMemo(
    () => (plainText !== undefined && splitMode !== 'none' ? tokenizeText(plainText, splitMode) : []),
    [plainText, splitMode],
  );

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el || reducedMotion || !isActivated) {
      return;
    }

    const constrained = isConstrainedHardware();
    const shouldReplay = replay && !constrained;

    const ctx = gsap.context(() => {
      const tokens = el.querySelectorAll<HTMLElement>('[data-tm-token]');
      const targets: gsap.TweenTarget =
        tokens.length > 0 ? Array.from(tokens) : el;
      const count = Math.max(tokens.length, 1);

      let fromVars: gsap.TweenVars;
      let toVars: gsap.TweenVars;

      if (isFocusVariant) {
        /* Framer TextMotion Preset #7 — 'focus': character optical sharpening */
        const charStagger =
          trigger === 'mount'
            ? tokens.length > 24
              ? 0.36 / count
              : 0.015
            : tokens.length > 40
              ? 0.6 / count
              : 0.018;
        const blurPx = constrained
          ? trigger === 'mount'
            ? 8
            : 6
          : trigger === 'mount'
            ? 11
            : 10;
        fromVars = {
          opacity: 0,
          scale: 1.12,
          filter: `blur(${blurPx}px)`,
          willChange: 'transform, opacity, filter',
        };
        toVars = {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          duration: trigger === 'mount' ? 0.56 : 0.64,
          delay,
          stagger: charStagger,
          ease: 'power3.out',
          clearProps: 'transform,filter,willChange',
        };
      } else if (variant === 'paragraph') {
        /* GPU-composited word-level upward glide for paragraphs (zero mid-scroll blur raster overhead) */
        const wordStagger = tokens.length > 22 ? 0.42 / count : 0.018;
        fromVars = {
          opacity: 0,
          y: 12,
          willChange: 'transform, opacity',
        };
        toVars = {
          opacity: 1,
          y: 0,
          duration: 0.48,
          delay,
          stagger: wordStagger,
          ease: 'power3.out',
          clearProps: 'transform,willChange',
        };
      } else {
        /* Restrained horizontal slide-in for eyebrows */
        fromVars = {
          opacity: 0,
          x: -10,
          willChange: 'transform, opacity',
        };
        toVars = {
          opacity: 1,
          x: 0,
          duration: 0.42,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,willChange',
        };
      }

      if (trigger === 'mount') {
        gsap.fromTo(targets, fromVars, toVars);
        return;
      }

      const tl = gsap.timeline({ paused: true });
      tl.fromTo(targets, fromVars, toVars);

      ScrollTrigger.create({
        trigger: el,
        start: 'top 98%',
        once: !shouldReplay,
        invalidateOnRefresh: true,
        onEnter: () => tl.play(),
        onEnterBack: () => tl.play(),
      });

      if (shouldReplay) {
        ScrollTrigger.create({
          trigger: el,
          start: 'top bottom',
          invalidateOnRefresh: true,
          onLeaveBack: () => tl.pause(0),
        });
      }

      if (enterImmediatelyRef.current) {
        tl.play();
      }
    }, el);

    return () => ctx.revert();
  }, [delay, isActivated, isFocusVariant, plainText, reducedMotion, replay, trigger, variant]);

  const Tag = as;
  const rootClasses = [
    'tm-root',
    !isActivated ? 'tm-pending' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (splitMode === 'none' || plainText === undefined) {
    return (
      <Tag ref={setRootNode} id={id} className={rootClasses}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag ref={setRootNode} id={id} className={rootClasses}>
      <span className="sr-only">{plainText}</span>
      <span aria-hidden="true">
        {parsedLines.map((line, lineIdx) => (
          <Fragment key={lineIdx}>
            {lineIdx > 0 ? <br /> : null}
            {line.tokens.map((tok, tokIdx) => {
              if (tok.isSpace) {
                return (
                  <Fragment key={`${lineIdx}-sp-${tokIdx}`}>
                    {tok.text}
                  </Fragment>
                );
              }

              if (tok.chars) {
                return (
                  <span key={`${lineIdx}-wd-${tokIdx}`} className="tm-word">
                    {tok.chars.map((char, charIdx) => (
                      <span
                        key={`${lineIdx}-${tokIdx}-${charIdx}`}
                        className="tm-token tm-token--char"
                        data-tm-token=""
                      >
                        {char}
                      </span>
                    ))}
                  </span>
                );
              }

              return (
                <span
                  key={`${lineIdx}-wd-${tokIdx}`}
                  className="tm-token tm-token--word"
                  data-tm-token=""
                >
                  {tok.text}
                </span>
              );
            })}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
