import { useEffect, useRef } from 'react';
import './DotGridBackground.css';

export type DotGridMask = 'radial' | 'top-fade' | 'none';
export type DotGridTone = 'light' | 'dark';

export interface DotGridBackgroundProps {
  /** Override dot color (supports hex, rgb/rgba, or CSS custom properties) */
  dotColor?: string;
  /** Monochrome ink preset when dotColor is omitted */
  tone?: DotGridTone;
  /** Base dot diameter in CSS pixels */
  dotSize?: number;
  /** Lattice center-to-center spacing in CSS pixels */
  dotSpacing?: number;
  /** Orbital angular velocity multiplier */
  orbitSpeed?: number;
  /** Cursor influence radius in CSS pixels */
  impactRadius?: number;
  /** Maximum scale factor applied at cursor core */
  scaleOnHover?: number;
  /** Enable tilted 3D per-dot elliptical orbits inside impactRadius */
  enableRevolve?: boolean;
  /** Base resting opacity of idle dots */
  restAlpha?: number;
  /** Editorial edge fade treatment */
  mask?: DotGridMask;
  /** Optional className appended to root container */
  className?: string;
}

interface OrbitDot {
  bx: number;
  by: number;
  inclination: number;
  ascension: number;
  phase: number;
  speedMult: number;
}

interface RgbColor {
  r: number;
  g: number;
  b: number;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function resolveCssVar(raw: string, el: Element): string {
  const s = raw.trim();
  if (!s.startsWith('var(')) return s;

  const inner = s.slice(4, -1).trim();
  const commaIdx = inner.indexOf(',');
  const varName = (commaIdx !== -1 ? inner.slice(0, commaIdx) : inner).trim();
  const fallback = commaIdx !== -1 ? inner.slice(commaIdx + 1).trim() : '';

  try {
    const resolved = getComputedStyle(el).getPropertyValue(varName).trim();
    if (resolved) return resolved;
  } catch {
    /* ignore style read errors */
  }

  if (fallback) return resolveCssVar(fallback, el);
  return '#090909';
}

function parseColor(raw: string, el: Element): RgbColor {
  const color = resolveCssVar(raw, el);
  if (color.startsWith('rgb')) {
    const m = color.match(/[\d.]+/g) || [];
    return {
      r: Number(m[0]) || 0,
      g: Number(m[1]) || 0,
      b: Number(m[2]) || 0,
    };
  }

  let hex = color.replace('#', '');
  if (hex.length === 3) {
    hex = hex
      .split('')
      .map((c) => c + c)
      .join('');
  }

  const parsed = parseInt(hex.slice(0, 6), 16);
  if (Number.isNaN(parsed)) {
    return { r: 9, g: 9, b: 9 };
  }

  return {
    r: (parsed >> 16) & 255,
    g: (parsed >> 8) & 255,
    b: parsed & 255,
  };
}

export function DotGridBackground({
  dotColor,
  tone = 'light',
  dotSize = 3.2,
  dotSpacing = 26,
  orbitSpeed = 2.2,
  impactRadius = 185,
  scaleOnHover = 2.25,
  enableRevolve = true,
  restAlpha = 0.26,
  mask = 'radial',
  className = '',
}: DotGridBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const resolvedColorToken =
    dotColor ??
    (tone === 'dark' ? 'var(--color-pure-white)' : 'var(--color-obsidian)');

  const cfgRef = useRef({
    dotColor: resolvedColorToken,
    dotSize,
    dotSpacing,
    orbitSpeed,
    impactRadius,
    scaleOnHover,
    enableRevolve,
    restAlpha,
  });

  /* Sync runtime config inside effect for React 19 hook purity */
  useEffect(() => {
    cfgRef.current = {
      dotColor: resolvedColorToken,
      dotSize,
      dotSpacing,
      orbitSpeed,
      impactRadius,
      scaleOnHover,
      enableRevolve,
      restAlpha,
    };
  }, [
    resolvedColorToken,
    dotSize,
    dotSpacing,
    orbitSpeed,
    impactRadius,
    scaleOnHover,
    enableRevolve,
    restAlpha,
  ]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia(
      '(hover: hover) and (pointer: fine)',
    );

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots: OrbitDot[] = [];
    let spacingSnap = cfgRef.current.dotSpacing;
    let cachedColorKey = '';
    let cachedRgb: RgbColor = { r: 9, g: 9, b: 9 };

    /* Smoothed pointer state retained through leave decay; loop sleeps when idle */
    const mouse = { x: -9999, y: -9999 };
    let hovering = false;
    let isAnimating = false;
    let leaveTs = 0;
    let prevTs = 0;
    let rafId = 0;
    let globalAngle = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;

    const getCachedRgb = (colorToken: string): RgbColor => {
      if (cachedColorKey !== colorToken) {
        cachedColorKey = colorToken;
        cachedRgb = parseColor(colorToken, canvas);
      }
      return cachedRgb;
    };

    const buildDots = () => {
      const sp = Math.max(8, cfgRef.current.dotSpacing);
      spacingSnap = sp;
      dots = [];
      const cols = Math.ceil(width / sp) + 2;
      const rows = Math.ceil(height / sp) + 2;

      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          dots.push({
            bx: c * sp,
            by: r * sp,
            inclination: Math.random() * Math.PI,
            ascension: Math.random() * Math.PI * 2,
            phase: Math.random() * Math.PI * 2,
            speedMult: 0.7 + Math.random() * 0.6,
          });
        }
      }
    };

    const drawStatic = () => {
      if (width === 0 || height === 0) return;
      const cfg = cfgRef.current;
      if (spacingSnap !== cfg.dotSpacing) buildDots();

      ctx.clearRect(0, 0, width, height);
      const rgb = getCachedRgb(cfg.dotColor);
      const r = cfg.dotSize / 2;

      ctx.fillStyle = `rgba(${rgb.r},${rgb.g},${rgb.b},${cfg.restAlpha})`;
      ctx.beginPath();
      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        ctx.moveTo(d.bx + r, d.by);
        ctx.arc(d.bx, d.by, r, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(0, rect.width);
      height = Math.max(0, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildDots();
      if (motionQuery.matches || !isAnimating) {
        drawStatic();
      }
    };

    const loop = (ts: number) => {
      if (motionQuery.matches || !isVisible || !isTabVisible || !isAnimating) {
        rafId = 0;
        return;
      }

      const cfg = cfgRef.current;
      if (spacingSnap !== cfg.dotSpacing) buildDots();

      const timeSinceLeave = hovering ? 0 : Math.max(0, ts - leaveTs) / 1e3;
      const decay = hovering
        ? 1
        : smoothstep(Math.max(0, 1 - timeSinceLeave * 1.5));

      if (!hovering && decay <= 0.001) {
        mouse.x = -9999;
        mouse.y = -9999;
        isAnimating = false;
        rafId = 0;
        drawStatic();
        return;
      }

      rafId = window.requestAnimationFrame(loop);

      const dt = Math.min((ts - (prevTs || ts)) / 1e3, 0.05);
      prevTs = ts;
      globalAngle += cfg.orbitSpeed * dt;
      ctx.clearRect(0, 0, width, height);

      const rgb = getCachedRgb(cfg.dotColor);
      const mx = mouse.x;
      const my = mouse.y;
      const maxRad = cfg.impactRadius;
      const maxRadSq = maxRad * maxRad;
      const baseR = cfg.dotSize / 2;

      const activeDots: Array<{
        x: number;
        y: number;
        r: number;
        alpha: number;
      }> = [];

      /* Batch all resting dots outside pointer influence into a single fill call */
      ctx.fillStyle = `rgba(${rgb.r},${rgb.g},${rgb.b},${cfg.restAlpha})`;
      ctx.beginPath();

      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        const dx = d.bx - mx;
        const dy = d.by - my;
        const distSq = dx * dx + dy * dy;

        if (distSq >= maxRadSq || distSq <= 0) {
          ctx.moveTo(d.bx + baseR, d.by);
          ctx.arc(d.bx, d.by, baseR, 0, Math.PI * 2);
          continue;
        }

        const dist = Math.sqrt(distSq);
        const t = dist / maxRad;
        const inf = smoothstep(1 - t) * decay;

        let x = d.bx;
        let y = d.by;
        let scale: number;
        let alpha: number;

        if (cfg.enableRevolve) {
          const orbitR = (1 - t) * cfg.dotSpacing * 0.72 * inf;
          const theta = globalAngle * d.speedMult + d.phase;

          const cosA = Math.cos(d.ascension);
          const sinA = Math.sin(d.ascension);
          const cosI = Math.cos(d.inclination);
          const sinI = Math.sin(d.inclination);

          const lx = Math.cos(theta);
          const ly = Math.sin(theta) * cosI;
          const lz = Math.sin(theta) * sinI;

          const ox = (lx * cosA - ly * sinA) * orbitR;
          const oy = (lx * sinA + ly * cosA) * orbitR;
          x = d.bx + ox;
          y = d.by + oy;

          const depthScale = 1 - inf * (0.25 * (1 - (lz + 1) * 0.5));
          scale = (1 + (cfg.scaleOnHover - 1) * inf) * depthScale;
          alpha = (cfg.restAlpha + (1 - cfg.restAlpha) * inf) * depthScale;
        } else {
          scale = 1 + (cfg.scaleOnHover - 1) * inf;
          alpha = cfg.restAlpha + (1 - cfg.restAlpha) * inf;
        }

        activeDots.push({ x, y, r: baseR * scale, alpha });
      }

      ctx.fill();

      for (let i = 0; i < activeDots.length; i += 1) {
        const dot = activeDots[i];
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb.r},${rgb.g},${rgb.b},${dot.alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    const syncLoop = () => {
      if (motionQuery.matches) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        isAnimating = false;
        drawStatic();
        return;
      }

      if (isVisible && isTabVisible && isAnimating && !rafId) {
        prevTs = performance.now();
        rafId = window.requestAnimationFrame(loop);
      } else if ((!isVisible || !isTabVisible || !isAnimating) && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        if (!isAnimating) {
          drawStatic();
        }
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resize();

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        syncLoop();
      },
      { threshold: 0 },
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncLoop();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', syncLoop);

    /* Attach passive pointer listeners to parent hero section (canvas is pointer-events: none) */
    const interactiveHost = container.parentElement;
    let cleanupPointer: (() => void) | null = null;

    if (interactiveHost && pointerQuery.matches) {
      const updateMouseFromEvent = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse') return;
        const rect = canvas.getBoundingClientRect();
        mouse.x = event.clientX - rect.left;
        mouse.y = event.clientY - rect.top;
        hovering = true;
        if (!isAnimating) {
          isAnimating = true;
          syncLoop();
        }
      };

      const handlePointerLeave = () => {
        hovering = false;
        leaveTs = performance.now();
      };

      interactiveHost.addEventListener('pointermove', updateMouseFromEvent, {
        passive: true,
      });
      interactiveHost.addEventListener('pointerenter', updateMouseFromEvent, {
        passive: true,
      });
      interactiveHost.addEventListener('pointerleave', handlePointerLeave);

      cleanupPointer = () => {
        interactiveHost.removeEventListener('pointermove', updateMouseFromEvent);
        interactiveHost.removeEventListener(
          'pointerenter',
          updateMouseFromEvent,
        );
        interactiveHost.removeEventListener(
          'pointerleave',
          handlePointerLeave,
        );
      };
    }

    syncLoop();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', syncLoop);
      cleanupPointer?.();
    };
  }, []);

  const maskClass =
    mask === 'radial'
      ? 'dot-grid-bg--mask-radial'
      : mask === 'top-fade'
        ? 'dot-grid-bg--mask-top-fade'
        : '';

  const rootClasses = ['dot-grid-bg', maskClass, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={containerRef} className={rootClasses} aria-hidden="true">
      <canvas ref={canvasRef} className="dot-grid-bg__canvas" />
    </div>
  );
}
