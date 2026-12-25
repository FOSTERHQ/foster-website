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
  /** Subtle orbital drift speed multiplier */
  orbitalSpeed?: number;
  /** Enables high-sensitivity pointer 3D lens, grid tilt & mesh reveal */
  interactive?: boolean;
  /** Optional className appended to root element */
  className?: string;
}

const ALPHA_BUCKETS = 12;
const MESH_BANDS = 3;
const FOV = 560;
const ORBIT_RING_STEPS = 84;

export function DotGridBackground({
  mask = 'radial',
  tone = 'light',
  spacing = 28,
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
    let cols = 0;
    let rows = 0;
    let frameId: number | null = null;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let startTime = performance.now();

    /* High-sensitivity pointer tracking in normalized [0..1] viewport space */
    let pointerActive = false;
    let targetPtrX = 0.5;
    let targetPtrY = 0.38;
    let smoothPtrX = 0.5;
    let smoothPtrY = 0.38;
    let pointerStrength = 0;

    /* Preallocated typed arrays for zero per-frame heap allocations */
    let gridX = new Float32Array(0);
    let gridY = new Float32Array(0);
    let gridScale = new Float32Array(0);
    let gridFocus = new Float32Array(0);
    let gridValid = new Uint8Array(0);

    const dotRgb = tone === 'dark' ? '255, 255, 255' : '9, 9, 9';
    const baseMinAlpha = tone === 'dark' ? 0.12 : 0.12;
    const baseMaxAlpha = tone === 'dark' ? 0.28 : 0.25;
    const cursorBoostAlpha = tone === 'dark' ? 0.42 : 0.4;

    interface BucketDot {
      x: number;
      y: number;
      r: number;
    }

    interface MeshSegment {
      x1: number;
      y1: number;
      x2: number;
      y2: number;
    }

    const bucketQueues: BucketDot[][] = Array.from(
      { length: ALPHA_BUCKETS },
      () => [],
    );
    const meshBandQueues: MeshSegment[][] = Array.from(
      { length: MESH_BANDS },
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

      cols = Math.ceil(width / spacing) + 6;
      rows = Math.ceil(height / spacing) + 6;
      const total = cols * rows;

      if (gridX.length < total) {
        gridX = new Float32Array(total);
        gridY = new Float32Array(total);
        gridScale = new Float32Array(total);
        gridFocus = new Float32Array(total);
        gridValid = new Uint8Array(total);
      }
    };

    const drawOrbitalRingAndSatellites = (
      cx: number,
      cy: number,
      rx: number,
      ry: number,
      zShift: number,
      sinX: number,
      cosX: number,
      sinY: number,
      cosY: number,
      tiltRoll: number,
      ringAlpha: number,
      satellitePhase: number,
      satelliteCount: number,
    ) => {
      const sinR = Math.sin(tiltRoll);
      const cosR = Math.cos(tiltRoll);

      const projectOrbitPoint = (theta: number) => {
        const px = Math.cos(theta) * rx;
        const py = Math.sin(theta) * ry;

        const rx0 = px * cosR - py * sinR;
        const ry0 = px * sinR + py * cosR;

        const x1 = rx0 * cosY - zShift * sinY;
        const z1 = rx0 * sinY + zShift * cosY;
        const y2 = ry0 * cosX - z1 * sinX;
        const z2 = ry0 * sinX + z1 * cosX;

        const zCam = z2 + 64;
        if (zCam <= -FOV + 50) return null;

        const scale = FOV / (FOV + zCam);
        return {
          x: cx + x1 * scale,
          y: cy + y2 * scale,
          scale,
        };
      };

      ctx.strokeStyle = `rgba(${dotRgb}, ${ringAlpha.toFixed(3)})`;
      ctx.lineWidth = 0.85;
      ctx.beginPath();

      let penDown = false;
      for (let i = 0; i <= ORBIT_RING_STEPS; i += 1) {
        const pt = projectOrbitPoint((i / ORBIT_RING_STEPS) * Math.PI * 2);
        if (!pt) {
          penDown = false;
          continue;
        }
        if (!penDown) {
          ctx.moveTo(pt.x, pt.y);
          penDown = true;
        } else {
          ctx.lineTo(pt.x, pt.y);
        }
      }
      ctx.stroke();

      /* Precision satellite nodes gliding along the 3D orbital track */
      ctx.fillStyle = `rgba(${dotRgb}, ${Math.min(ringAlpha * 3.1, 0.48).toFixed(3)})`;
      ctx.strokeStyle = `rgba(${dotRgb}, ${Math.min(ringAlpha * 1.9, 0.28).toFixed(3)})`;
      ctx.lineWidth = 0.75;

      for (let s = 0; s < satelliteCount; s += 1) {
        const angle = satellitePhase + (s * Math.PI * 2) / satelliteCount;
        const sat = projectOrbitPoint(angle);
        if (!sat) continue;

        const satR = 1.9 * Math.min(sat.scale, 1.15);
        const haloR = 5.2 * Math.min(sat.scale, 1.15);

        ctx.beginPath();
        ctx.arc(sat.x, sat.y, satR, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(sat.x, sat.y, haloR, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const drawFrame = (now: number, staticMode: boolean) => {
      if (width === 0 || height === 0 || cols === 0 || rows === 0) return;

      ctx.clearRect(0, 0, width, height);

      const elapsed = staticMode ? 0 : ((now - startTime) / 1000) * orbitalSpeed;

      /* High-responsiveness pointer interpolation */
      const targetStrength = interactive && pointerActive ? 1 : 0;
      pointerStrength += (targetStrength - pointerStrength) * 0.22;
      smoothPtrX += (targetPtrX - smoothPtrX) * 0.22;
      smoothPtrY += (targetPtrY - smoothPtrY) * 0.22;

      const normPtrX = smoothPtrX - 0.5;
      const normPtrY = smoothPtrY - 0.5;
      const cursorPxX = smoothPtrX * width;
      const cursorPxY = smoothPtrY * height;

      /* Smooth Gaussian spotlight radius */
      const spotlightRadius = Math.min(Math.max(width * 0.26, 200), 300);
      const maxFieldRadius = spotlightRadius * 1.25;
      const maxFieldSq = maxFieldRadius * maxFieldRadius;

      /* Sculpted 3D orbital angles with snappy camera parallax */
      const orbitAngleX =
        0.24 +
        Math.sin(elapsed * 0.42) * 0.055 +
        normPtrY * 0.22 * pointerStrength;
      const orbitAngleY =
        Math.cos(elapsed * 0.34) * 0.075 + normPtrX * 0.25 * pointerStrength;

      const sinX = Math.sin(orbitAngleX);
      const cosX = Math.cos(orbitAngleX);
      const sinY = Math.sin(orbitAngleY);
      const cosY = Math.cos(orbitAngleY);

      const driftX = staticMode ? 0 : Math.cos(elapsed * 0.48) * 10;
      const driftY = staticMode ? 0 : Math.sin(elapsed * 0.38) * 8;

      const cx = width * 0.5;
      const cy = height * 0.46;

      /* 1. Outer & inner 3D orbital horizon rings with gliding satellite nodes */
      const outerRx = Math.max(width * 0.39, 220);
      const outerRy = Math.max(height * 0.34, 150);
      drawOrbitalRingAndSatellites(
        cx,
        cy,
        outerRx,
        outerRy,
        -12,
        sinX,
        cosX,
        sinY,
        cosY,
        0.08 + elapsed * 0.05,
        0.105 + pointerStrength * 0.045,
        elapsed * 0.24,
        3,
      );
      drawOrbitalRingAndSatellites(
        cx,
        cy,
        outerRx * 0.65,
        outerRy * 0.65,
        14,
        sinX,
        cosX,
        sinY,
        cosY,
        -0.12 - elapsed * 0.06,
        0.085 + pointerStrength * 0.04,
        -elapsed * 0.32 + 1.1,
        2,
      );

      /* 2. Project 3D lattice with smooth Gaussian cursor elevation & lens */
      const halfSpanW = ((cols - 1) * spacing) * 0.5;
      const halfSpanH = ((rows - 1) * spacing) * 0.5;
      const worldPtrX = normPtrX * width;
      const worldPtrY = normPtrY * height;

      for (let i = 0; i < ALPHA_BUCKETS; i += 1) {
        bucketQueues[i].length = 0;
      }
      for (let m = 0; m < MESH_BANDS; m += 1) {
        meshBandQueues[m].length = 0;
      }

      for (let row = 0; row < rows; row += 1) {
        const y0Base = row * spacing - halfSpanH + driftY;
        const rowPhase = row * 0.38;

        for (let col = 0; col < cols; col += 1) {
          const idx = row * cols + col;
          const x0Base = col * spacing - halfSpanW + driftX;
          const colPhase = col * 0.34;

          /* Continuous sculptural 3D wave & gentle dome curvature */
          const radialDist = Math.hypot(
            x0Base / (halfSpanW || 1),
            y0Base / (halfSpanH || 1),
          );
          const waveZ = staticMode
            ? (1 - Math.min(radialDist, 1.35)) * 32 +
              Math.sin(colPhase) * 14 +
              Math.cos(rowPhase) * 12
            : Math.sin(colPhase + elapsed * 0.92) * 19 +
              Math.cos(rowPhase - elapsed * 0.76) * 16 +
              (1 - Math.min(radialDist, 1.35)) * 34;

          let x0 = x0Base;
          let y0 = y0Base;
          let zElev = waveZ;

          /* Silky Gaussian cursor bump — zero sharp boundary kinks */
          if (pointerStrength > 0.01) {
            const wdx = x0Base - worldPtrX;
            const wdy = y0Base - worldPtrY;
            const wDistSq = wdx * wdx + wdy * wdy;

            if (wDistSq < maxFieldSq * 1.35) {
              const t = Math.sqrt(wDistSq) / spotlightRadius;
              const gaussian = Math.exp(-2.8 * t * t) * pointerStrength;
              const dist = Math.sqrt(wDistSq) || 1;
              zElev -= gaussian * 46;
              x0 += (wdx / dist) * gaussian * 7;
              y0 += (wdy / dist) * gaussian * 7;
            }
          }

          /* 3D Y then X orbital rotation */
          const x1 = x0 * cosY - zElev * sinY;
          const z1 = x0 * sinY + zElev * cosY;
          const y2 = y0 * cosX - z1 * sinX;
          const z2 = y0 * sinX + z1 * cosX;

          const zCam = z2 + 64;
          if (zCam <= -FOV + 50) {
            gridValid[idx] = 0;
            continue;
          }

          const scale = FOV / (FOV + zCam);
          const screenX = cx + x1 * scale;
          const screenY = cy + y2 * scale;

          if (
            screenX < -18 ||
            screenX > width + 18 ||
            screenY < -18 ||
            screenY > height + 18
          ) {
            gridValid[idx] = 0;
            continue;
          }

          gridValid[idx] = 1;
          gridX[idx] = screenX;
          gridY[idx] = screenY;
          gridScale[idx] = scale;

          /* Screen-space Gaussian cursor focus falloff */
          let focus = 0;
          if (pointerStrength > 0.01) {
            const dx = screenX - cursorPxX;
            const dy = screenY - cursorPxY;
            const distSq = dx * dx + dy * dy;

            if (distSq < maxFieldSq) {
              const t = Math.sqrt(distSq) / spotlightRadius;
              focus = Math.exp(-3.1 * t * t) * pointerStrength;
            }
          }
          gridFocus[idx] = focus;

          /* Typography-balanced monochrome depth + sharp focal lift */
          const depthFactor = Math.min(Math.max((scale - 0.68) / 0.42, 0), 1);
          const alpha =
            baseMinAlpha +
            depthFactor * (baseMaxAlpha - baseMinAlpha) +
            focus * cursorBoostAlpha;
          const dotRadius =
            (1.06 + depthFactor * 0.54) * Math.min(scale, 1.2) + focus * 0.92;

          const bucketIndex = Math.min(
            ALPHA_BUCKETS - 1,
            Math.max(0, Math.floor(alpha * 16)),
          );

          bucketQueues[bucketIndex].push({
            x: screenX,
            y: screenY,
            r: dotRadius,
          });
        }
      }

      /* 3. Feathered 3-band cursor constellation mesh (zero hard edges) */
      if (pointerStrength > 0.03) {
        for (let row = 0; row < rows; row += 1) {
          for (let col = 0; col < cols; col += 1) {
            const idx = row * cols + col;
            if (!gridValid[idx]) continue;

            const f0 = gridFocus[idx];
            if (f0 < 0.04) continue;

            const sx = gridX[idx];
            const sy = gridY[idx];

            if (col + 1 < cols && gridValid[idx + 1]) {
              const avgF = (f0 + gridFocus[idx + 1]) * 0.5;
              const band = avgF > 0.45 ? 2 : avgF > 0.18 ? 1 : 0;
              meshBandQueues[band].push({
                x1: sx,
                y1: sy,
                x2: gridX[idx + 1],
                y2: gridY[idx + 1],
              });
            }

            if (row + 1 < rows && gridValid[idx + cols]) {
              const avgF = (f0 + gridFocus[idx + cols]) * 0.5;
              const band = avgF > 0.45 ? 2 : avgF > 0.18 ? 1 : 0;
              meshBandQueues[band].push({
                x1: sx,
                y1: sy,
                x2: gridX[idx + cols],
                y2: gridY[idx + cols],
              });
            }
          }
        }

        const bandAlphas = [
          0.04 * pointerStrength,
          0.095 * pointerStrength,
          0.175 * pointerStrength,
        ];
        ctx.lineWidth = 0.75;
        for (let b = 0; b < MESH_BANDS; b += 1) {
          const segs = meshBandQueues[b];
          if (segs.length === 0) continue;

          ctx.strokeStyle = `rgba(${dotRgb}, ${bandAlphas[b].toFixed(3)})`;
          ctx.beginPath();
          for (let s = 0; s < segs.length; s += 1) {
            const seg = segs[s];
            ctx.moveTo(seg.x1, seg.y1);
            ctx.lineTo(seg.x2, seg.y2);
          }
          ctx.stroke();
        }
      }

      /* 4. Architectural 4x4 registration crosshairs & precision halo circles */
      ctx.strokeStyle = `rgba(${dotRgb}, ${(0.17 + pointerStrength * 0.16).toFixed(3)})`;
      ctx.lineWidth = 0.85;
      ctx.beginPath();

      for (let row = 0; row < rows; row += 4) {
        for (let col = 0; col < cols; col += 4) {
          const idx = row * cols + col;
          if (!gridValid[idx]) continue;

          const sx = gridX[idx];
          const sy = gridY[idx];
          const scale = gridScale[idx];
          const focus = gridFocus[idx];

          const tick = 2.8 * scale + focus * 3.2;
          ctx.moveTo(sx - tick, sy);
          ctx.lineTo(sx + tick, sy);
          ctx.moveTo(sx, sy - tick);
          ctx.lineTo(sx, sy + tick);

          if (focus > 0.16 || scale > 1.03) {
            const haloR = 5.0 * scale + focus * 4.4;
            ctx.moveTo(sx + haloR, sy);
            ctx.arc(sx, sy, haloR, 0, Math.PI * 2);
          }
        }
      }

      ctx.stroke();

      /* 5. Batch-fill all lattice dots across 12 crisp alpha buckets */
      for (let b = 0; b < ALPHA_BUCKETS; b += 1) {
        const list = bucketQueues[b];
        if (list.length === 0) continue;

        const bucketAlpha = Math.min((b + 1.4) / 16, 0.72);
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

    /* Attach sensitive passive pointer tracking to parent hero section */
    const interactiveHost = container.parentElement;
    let cleanupPointer: (() => void) | null = null;

    if (interactive && interactiveHost && pointerQuery.matches) {
      const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerType !== 'mouse' || motionQuery.matches) return;
        const rect = container.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        targetPtrX = Math.min(
          Math.max((event.clientX - rect.left) / rect.width, 0),
          1,
        );
        targetPtrY = Math.min(
          Math.max((event.clientY - rect.top) / rect.height, 0),
          1,
        );
        pointerActive = true;
      };

      const handlePointerLeave = () => {
        pointerActive = false;
        targetPtrX = 0.5;
        targetPtrY = 0.38;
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
