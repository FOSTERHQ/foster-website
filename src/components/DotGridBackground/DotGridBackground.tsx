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
  cosInc: number;
  sinInc: number;
  cosAsc: number;
  sinAsc: number;
  phase: number;
  speedMult: number;
  inf: number;
}

interface RgbaColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function parseComputedColor(raw: string): RgbaColor {
  const match = raw.match(
    /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)/i,
  );
  if (!match) {
    return { r: 9, g: 9, b: 9, a: 1 };
  }

  let alpha = 1;
  if (match[4] !== undefined) {
    alpha = match[4].endsWith('%')
      ? Number(match[4].slice(0, -1)) / 100
      : Number(match[4]);
  }

  return {
    r: Math.round(Number(match[1])),
    g: Math.round(Number(match[2])),
    b: Math.round(Number(match[3])),
    a: Number.isFinite(alpha) ? Math.max(0, Math.min(1, alpha)) : 1,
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

  const onConfigUpdateRef = useRef<(() => void) | null>(null);

  /* Sync runtime config & redraw idle canvas whenever visual props change */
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
    onConfigUpdateRef.current?.();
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

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots: OrbitDot[] = [];
    let spacingSnap = cfgRef.current.dotSpacing;

    /* Reusable flat scratch buffer [x, y, r, alpha, ...] for zero per-frame allocations */
    const activeBuf: number[] = [];

    let colorDirty = true;
    let cachedRgb: RgbaColor = { r: 9, g: 9, b: 9, a: 1 };

    const mouse = { x: -9999, y: -9999, clientX: 0, clientY: 0 };
    let hovering = false;
    let isAnimating = false;
    let prevTs = 0;
    let rafId = 0;
    let globalAngle = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;

    const getRgb = (): RgbaColor => {
      if (colorDirty) {
        colorDirty = false;
        cachedRgb = parseComputedColor(getComputedStyle(canvas).color);
      }
      return cachedRgb;
    };

    const buildDots = () => {
      const sp = Math.max(8, cfgRef.current.dotSpacing);
      spacingSnap = sp;

      const cols = Math.max(1, Math.floor(width / sp) + 1);
      const rows = Math.max(1, Math.floor(height / sp) + 1);
      const offsetX = (width - (cols - 1) * sp) * 0.5;
      const offsetY = (height - (rows - 1) * sp) * 0.5;

      const nextDots: OrbitDot[] = [];

      for (let r = 0; r < rows; r += 1) {
        const by = offsetY + r * sp;
        for (let c = 0; c < cols; c += 1) {
          const inclination = (0.18 + Math.random() * 0.64) * Math.PI;
          const ascension = Math.random() * Math.PI * 2;

          nextDots.push({
            bx: offsetX + c * sp,
            by,
            cosInc: Math.cos(inclination),
            sinInc: Math.sin(inclination),
            cosAsc: Math.cos(ascension),
            sinAsc: Math.sin(ascension),
            phase: Math.random() * Math.PI * 2,
            speedMult: 0.72 + Math.random() * 0.56,
            inf: 0,
          });
        }
      }

      dots = nextDots;
    };

    const drawStatic = () => {
      if (width === 0 || height === 0) return;
      const cfg = cfgRef.current;
      if (spacingSnap !== cfg.dotSpacing) buildDots();

      ctx.clearRect(0, 0, width, height);
      const rgb = getRgb();
      const r = Math.max(0.5, cfg.dotSize / 2);
      const alpha = Math.max(0, Math.min(1, cfg.restAlpha * rgb.a));

      ctx.fillStyle = `rgba(${rgb.r},${rgb.g},${rgb.b},${alpha.toFixed(3)})`;
      ctx.beginPath();
      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        d.inf = 0;
        ctx.moveTo(d.bx + r, d.by);
        ctx.arc(d.bx, d.by, r, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(0, rect.width);
      height = Math.max(0, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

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

      const dt = Math.min(Math.max((ts - (prevTs || ts)) / 1000, 0.001), 0.05);
      prevTs = ts;
      globalAngle += cfg.orbitSpeed * dt;

      ctx.clearRect(0, 0, width, height);

      const rgb = getRgb();
      const mx = mouse.x;
      const my = mouse.y;
      const maxRad = Math.max(20, cfg.impactRadius);
      const maxRadSq = maxRad * maxRad;
      const invMaxRad = 1 / maxRad;
      const baseR = Math.max(0.5, cfg.dotSize / 2);
      const restA = Math.max(0, Math.min(1, cfg.restAlpha * rgb.a));

      /* Frame-rate-independent attack (crisp) & decay (silky ease-out wind-down) */
      const attackLerp = 1 - Math.exp(-14 * dt);
      const decayLerp = 1 - Math.exp(-5.2 * dt);

      let activeLen = 0;
      let anyActive = false;

      /* Batch all resting dots into one fill call */
      ctx.fillStyle = `rgba(${rgb.r},${rgb.g},${rgb.b},${restA.toFixed(3)})`;
      ctx.beginPath();

      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];

        let targetInf = 0;
        if (hovering) {
          const dx = d.bx - mx;
          const dy = d.by - my;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxRadSq) {
            targetInf = smoothstep(1 - Math.sqrt(distSq) * invMaxRad);
          }
        }

        const lerpRate = targetInf > d.inf ? attackLerp : decayLerp;
        d.inf += (targetInf - d.inf) * lerpRate;

        if (d.inf < 0.0015 && targetInf === 0) {
          d.inf = 0;
          ctx.moveTo(d.bx + baseR, d.by);
          ctx.arc(d.bx, d.by, baseR, 0, Math.PI * 2);
          continue;
        }

        anyActive = true;
        const inf = d.inf;

        let x = d.bx;
        let y = d.by;
        let scale: number;
        let alpha: number;

        if (cfg.enableRevolve) {
          const orbitR = cfg.dotSpacing * 0.68 * inf;
          const theta = globalAngle * d.speedMult + d.phase;
          const cosT = Math.cos(theta);
          const sinT = Math.sin(theta);

          const ly = sinT * d.cosInc;
          const lz = sinT * d.sinInc;

          x = d.bx + (cosT * d.cosAsc - ly * d.sinAsc) * orbitR;
          y = d.by + (cosT * d.sinAsc + ly * d.cosAsc) * orbitR;

          const depthScale = 1 - inf * (0.24 * (1 - (lz + 1) * 0.5));
          scale = (1 + (cfg.scaleOnHover - 1) * inf) * depthScale;
          alpha =
            Math.min(1, (cfg.restAlpha + (1 - cfg.restAlpha) * inf) * depthScale) *
            rgb.a;
        } else {
          scale = 1 + (cfg.scaleOnHover - 1) * inf;
          alpha = (cfg.restAlpha + (1 - cfg.restAlpha) * inf) * rgb.a;
        }

        activeBuf[activeLen] = x;
        activeBuf[activeLen + 1] = y;
        activeBuf[activeLen + 2] = baseR * scale;
        activeBuf[activeLen + 3] = Math.max(0, Math.min(1, alpha));
        activeLen += 4;
      }

      ctx.fill();

      for (let i = 0; i < activeLen; i += 4) {
        ctx.beginPath();
        ctx.arc(activeBuf[i], activeBuf[i + 1], activeBuf[i + 2], 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb.r},${rgb.g},${rgb.b},${activeBuf[i + 3].toFixed(3)})`;
        ctx.fill();
      }

      if (!hovering && !anyActive) {
        mouse.x = -9999;
        mouse.y = -9999;
        isAnimating = false;
        rafId = 0;
        drawStatic();
        return;
      }

      rafId = window.requestAnimationFrame(loop);
    };

    const syncLoop = () => {
      if (motionQuery.matches) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        hovering = false;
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

    onConfigUpdateRef.current = () => {
      colorDirty = true;
      if (!isAnimating || motionQuery.matches) {
        drawStatic();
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

    /* Refresh cached theme color automatically when theme attributes/classes toggle */
    const themeObserver = new MutationObserver(() => {
      colorDirty = true;
      if (!isAnimating) {
        drawStatic();
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'style', 'data-theme', 'data-surface'],
    });
    themeObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ['class', 'style', 'data-theme', 'data-surface'],
    });

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncLoop();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', syncLoop);

    /* Attach passive pointer listeners to parent host while canvas remains pointer-events: none */
    const interactiveHost = container.parentElement;

    const updateMouseFromClient = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      mouse.clientX = clientX;
      mouse.clientY = clientY;
      mouse.x = clientX - rect.left;
      mouse.y = clientY - rect.top;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || motionQuery.matches) return;
      updateMouseFromClient(event.clientX, event.clientY);
      hovering = true;
      if (!isAnimating) {
        isAnimating = true;
        syncLoop();
      }
    };

    const handlePointerLeave = () => {
      hovering = false;
    };

    const handleWindowScroll = () => {
      if (!hovering || !interactiveHost) return;
      const rect = canvas.getBoundingClientRect();
      const nextX = mouse.clientX - rect.left;
      const nextY = mouse.clientY - rect.top;
      const pad = cfgRef.current.impactRadius;

      if (
        nextX < -pad ||
        nextX > rect.width + pad ||
        nextY < -pad ||
        nextY > rect.height + pad
      ) {
        hovering = false;
        return;
      }

      mouse.x = nextX;
      mouse.y = nextY;
    };

    if (interactiveHost) {
      interactiveHost.addEventListener('pointermove', handlePointerMove, {
        passive: true,
      });
      interactiveHost.addEventListener('pointerenter', handlePointerMove, {
        passive: true,
      });
      interactiveHost.addEventListener('pointerleave', handlePointerLeave);
      interactiveHost.addEventListener('pointercancel', handlePointerLeave);
      window.addEventListener('blur', handlePointerLeave);
      window.addEventListener('scroll', handleWindowScroll, { passive: true });
    }

    syncLoop();

    return () => {
      onConfigUpdateRef.current = null;
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', syncLoop);
      if (interactiveHost) {
        interactiveHost.removeEventListener('pointermove', handlePointerMove);
        interactiveHost.removeEventListener('pointerenter', handlePointerMove);
        interactiveHost.removeEventListener('pointerleave', handlePointerLeave);
        interactiveHost.removeEventListener(
          'pointercancel',
          handlePointerLeave,
        );
        window.removeEventListener('blur', handlePointerLeave);
        window.removeEventListener('scroll', handleWindowScroll);
      }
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
      <canvas
        ref={canvasRef}
        className="dot-grid-bg__canvas"
        style={{ color: resolvedColorToken }}
      />
    </div>
  );
}
