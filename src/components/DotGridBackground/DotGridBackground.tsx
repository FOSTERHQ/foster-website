import { useEffect, useRef } from 'react';
import './DotGridBackground.css';

export type DotGridMask = 'radial' | 'top-fade' | 'none';
export type DotGridTone = 'light' | 'dark';

export interface DotGridBackgroundProps {
  /** Editorial edge fade treatment */
  mask?: DotGridMask;
  /** Ink polarity tuned for light (#FFFFFF) or dark (#090909) sections */
  tone?: DotGridTone;
  /** Nominal CSS-pixel spacing between grid lattice nodes */
  spacing?: number;
  /** Subtle orbital drift speed multiplier (1 = default architectural cadence) */
  orbitalSpeed?: number;
  /** Enables fine-pointer camera parallax & proximity illumination */
  interactive?: boolean;
  /** Optional className appended to root element */
  className?: string;
}

const ALPHA_BUCKETS = 10;
const FOV = 780;

export function DotGridBackground({
  mask = 'radial',
  tone = 'light',
  spacing = 34,
  orbitalSpeed = 1,
  interactive = true,
  className = '',
}: DotGridBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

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
    let frameId: number | null = null;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let startTime = performance.now();

    /* Smoothed pointer state in container coordinates */
    let pointerActive = false;
    let targetPtrX = 0.5;
    let targetPtrY = 0.35;
    let smoothPtrX = 0.5;
    let smoothPtrY = 0.35;
    let pointerStrength = 0;

    const dotRgb = tone === 'dark' ? '255, 255, 255' : '9, 9, 9';
    const baseMinAlpha = tone === 'dark' ? 0.08 : 0.085;
    const baseMaxAlpha = tone === 'dark' ? 0.24 : 0.21;
    const cursorBoostAlpha = tone === 'dark' ? 0.26 : 0.24;

    interface ProjectedDot {
      x: number;
      y: number;
      r: number;
      bucket: number;
    }

    const bucketQueues: ProjectedDot[][] = Array.from(
      { length: ALPHA_BUCKETS },
      () => [],
    );

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (now: number, staticMode: boolean) => {
      if (width === 0 || height === 0) return;

      ctx.clearRect(0, 0, width, height);

      const elapsed = staticMode ? 0 : ((now - startTime) / 1000) * orbitalSpeed;

      /* Smooth cursor interpolation */
      const targetStrength = interactive && pointerActive ? 1 : 0;
      pointerStrength += (targetStrength - pointerStrength) * 0.08;
      smoothPtrX += (targetPtrX - smoothPtrX) * 0.085;
      smoothPtrY += (targetPtrY - smoothPtrY) * 0.085;

      const normPtrX = smoothPtrX - 0.5;
      const normPtrY = smoothPtrY - 0.5;
      const cursorPxX = smoothPtrX * width;
      const cursorPxY = smoothPtrY * height;
      const spotlightRadius = Math.min(Math.max(width * 0.22, 175), 250);
      const spotlightSq = spotlightRadius * spotlightRadius;

      /* Gentle 3D orbital angles (subtle yaw + architectural plane pitch) */
      const orbitAngleX =
        0.16 +
        Math.sin(elapsed * 0.34) * 0.035 +
        normPtrY * 0.085 * pointerStrength;
      const orbitAngleY =
        Math.cos(elapsed * 0.27) * 0.045 + normPtrX * 0.095 * pointerStrength;

      const sinX = Math.sin(orbitAngleX);
      const cosX = Math.cos(orbitAngleX);
      const sinY = Math.sin(orbitAngleY);
      const cosY = Math.cos(orbitAngleY);

      /* Slight orbital translation drift */
      const driftX = staticMode ? 0 : Math.cos(elapsed * 0.4) * 6;
      const driftY = staticMode ? 0 : Math.sin(elapsed * 0.32) * 5;

      const cx = width * 0.5;
      const cy = height * 0.46;

      /* Build centered 3D dot lattice extending slightly past edges */
      const cols = Math.ceil(width / spacing) + 4;
      const rows = Math.ceil(height / spacing) + 4;
      const halfSpanW = ((cols - 1) * spacing) * 0.5;
      const halfSpanH = ((rows - 1) * spacing) * 0.5;

      for (let i = 0; i < ALPHA_BUCKETS; i += 1) {
        bucketQueues[i].length = 0;
      }

      for (let row = 0; row < rows; row += 1) {
        const y0 = row * spacing - halfSpanH + driftY;
        const rowPhase = row * 0.42;

        for (let col = 0; col < cols; col += 1) {
          const x0 = col * spacing - halfSpanW + driftX;
          const colPhase = col * 0.36;

          /* Subtle sculptural Z wave giving the orbital plane 3D curvature */
          const radialDist = Math.hypot(x0 / (halfSpanW || 1), y0 / (halfSpanH || 1));
          const waveZ = staticMode
            ? (1 - Math.min(radialDist, 1.3)) * 18
            : Math.sin(colPhase + elapsed * 0.72) * 14 +
              Math.cos(rowPhase - elapsed * 0.58) * 12 +
              (1 - Math.min(radialDist, 1.3)) * 22;

          /* Apply 3D Y-axis then X-axis rotation */
          const x1 = x0 * cosY - waveZ * sinY;
          const z1 = x0 * sinY + waveZ * cosY;

          const y2 = y0 * cosX - z1 * sinX;
          const z2 = y0 * sinX + z1 * cosX;

          const zCam = z2 + 48;
          if (zCam <= -FOV + 40) continue;

          const scale = FOV / (FOV + zCam);
          const screenX = cx + x1 * scale;
          const screenY = cy + y2 * scale;

          if (
            screenX < -10 ||
            screenX > width + 10 ||
            screenY < -10 ||
            screenY > height + 10
          ) {
            continue;
          }

          /* Normalize depth factor (~0..1) */
          const depthFactor = Math.min(Math.max((scale - 0.74) / 0.34, 0), 1);
          let alpha =
            baseMinAlpha + depthFactor * (baseMaxAlpha - baseMinAlpha);
          let dotRadius = (0.98 + depthFactor * 0.48) * Math.min(scale, 1.12);

          /* Cursor spotlight proximity boost */
          if (pointerStrength > 0.01) {
            const dx = screenX - cursorPxX;
            const dy = screenY - cursorPxY;
            const distSq = dx * dx + dy * dy;

            if (distSq < spotlightSq) {
              const falloff = 1 - Math.sqrt(distSq) / spotlightRadius;
              const smoothFalloff = falloff * falloff * pointerStrength;
              alpha += smoothFalloff * cursorBoostAlpha;
              dotRadius += smoothFalloff * 0.55;
            }
          }

          const bucketIndex = Math.min(
            ALPHA_BUCKETS - 1,
            Math.max(0, Math.floor(alpha * 22)),
          );

          bucketQueues[bucketIndex].push({
            x: screenX,
            y: screenY,
            r: dotRadius,
            bucket: bucketIndex,
          });
        }
      }

      /* Batch-fill by alpha bucket (~10 draw calls max per frame) */
      for (let b = 0; b < ALPHA_BUCKETS; b += 1) {
        const list = bucketQueues[b];
        if (list.length === 0) continue;

        const bucketAlpha = Math.min((b + 1) / 22, 0.52);
        ctx.fillStyle = `rgba(${dotRgb}, ${bucketAlpha.toFixed(3)})`;
        ctx.beginPath();

        for (let j = 0; j < list.length; j += 1) {
          const d = list[j];
          ctx.moveTo(d.x + d.r, d.y);
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        }

        ctx.fill();
      }
    };

    const tick = (now: number) => {
      if (motionQuery.matches || !isVisible || !isTabVisible) {
        frameId = null;
        return;
      }

      drawFrame(now, false);
      frameId = window.requestAnimationFrame(tick);
    };

    const syncLoopState = () => {
      if (motionQuery.matches) {
        if (frameId !== null) {
          window.cancelAnimationFrame(frameId);
          frameId = null;
        }
        drawFrame(performance.now(), true);
        return;
      }

      if (isVisible && isTabVisible && frameId === null) {
        startTime = performance.now();
        frameId = window.requestAnimationFrame(tick);
      } else if ((!isVisible || !isTabVisible) && frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
    };

    resizeCanvas();
    if (motionQuery.matches) {
      drawFrame(performance.now(), true);
    } else {
      syncLoopState();
    }

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
      if (motionQuery.matches) {
        drawFrame(performance.now(), true);
      }
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        syncLoopState();
      },
      { threshold: 0 },
    );
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncLoopState();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const handleMotionChange = () => {
      syncLoopState();
    };
    motionQuery.addEventListener('change', handleMotionChange);

    /* Attach passive pointer tracking to parent section without blocking UI */
    const interactiveHost = container.parentElement;
    let cleanupPointer: (() => void) | null = null;

    if (interactive && interactiveHost && pointerQuery.matches) {
      const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse' || motionQuery.matches) return;
        const rect = container.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        targetPtrX = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
        targetPtrY = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);
        pointerActive = true;
      };

      const handlePointerLeave = () => {
        pointerActive = false;
        targetPtrX = 0.5;
        targetPtrY = 0.35;
      };

      interactiveHost.addEventListener('pointermove', handlePointerMove, {
        passive: true,
      });
      interactiveHost.addEventListener('pointerleave', handlePointerLeave);

      cleanupPointer = () => {
        interactiveHost.removeEventListener('pointermove', handlePointerMove);
        interactiveHost.removeEventListener('pointerleave', handlePointerLeave);
      };
    }

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);
      cleanupPointer?.();
    };
  }, [interactive, orbitalSpeed, spacing, tone]);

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
