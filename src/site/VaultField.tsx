import { useEffect, useRef } from 'react';

/**
 * A corridor of dotted arches drifting toward the viewer, drawn on canvas.
 * The vanishing point follows the pointer a little. Pauses off-screen and
 * draws a single still frame when the user prefers reduced motion.
 */
export function VaultField({ className = '' }: { readonly className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    // Phones and low-core devices get a lighter field: fewer dots, 1x pixels, ~30 fps.
    const lite = window.matchMedia('(max-width: 767px)').matches || (navigator.hardwareConcurrency || 8) <= 4;
    const ARCHES = lite ? 14 : 26;
    const DOTS = lite ? 70 : 150;
    const LEGS = 0.9;
    const RAILS = lite ? [0.1, 0.38, 0.62, 0.9] : [0.1, 0.26, 0.38, 0.5, 0.62, 0.74, 0.9];
    const RAIL_STEPS = lite ? 40 : 90;
    const FRAME_MS = lite ? 32 : 0;
    let lastFrame = 0;
    /** A point on the arch outline: left leg, rounded vault, right leg. u in [0, 1]. */
    const archPoint = (u: number): [number, number] => {
      if (u < 0.2) return [-1, LEGS * (1 - u / 0.2)];
      if (u > 0.8) return [1, LEGS * ((u - 0.8) / 0.2)];
      const a = Math.PI * (1 - (u - 0.2) / 0.6);
      return [Math.cos(a), -Math.sin(a) * 1.12];
    };
    const dust = Array.from({ length: lite ? 50 : 140 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: Math.random(),
      s: 0.3 + Math.random() * 0.9,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = lite ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time: number) => {
      const t = time / 1000;
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#ffffff';
      const narrow = w < 768;
      const cx = w * (narrow ? 0.5 : 0.64) + pointer.x * 40;
      const cy = h * 0.5 + pointer.y * 26;
      const unit = Math.max(w, h) * (narrow ? 0.9 : 0.62);

      for (let k = 0; k < ARCHES; k++) {
        // depth in (0, 1]: 1 is far away, near 0 is at the viewer
        const z = 1 - ((k / ARCHES + t * 0.028) % 1);
        const depth = 0.06 + z * 2.4;
        const s = unit / (depth * 2.2);
        const fadeFar = Math.min(1, (1 - z) * 3.2);
        const fadeNear = Math.min(1, (z - 0.02) * 9);
        const alpha = Math.max(0, Math.min(fadeFar, fadeNear));
        if (alpha <= 0.01) continue;

        const twist = Math.sin(t * 0.25 + k * 0.35) * 0.04;
        for (let i = 0; i <= DOTS; i++) {
          const [ax, ay] = archPoint(i / DOTS);
          const px = cx + (ax + twist * ay) * s;
          const py = cy + ay * s;
          if (px < -20 || px > w + 20 || py < -20 || py > h + 20) continue;
          const shimmer = lite ? 0.8 : 0.6 + 0.4 * Math.sin(t * 1.6 + i * 0.22 + k);
          const size = Math.max(1, 2.2 - depth * 0.5);
          ctx.globalAlpha = alpha * shimmer * 0.85;
          ctx.fillRect(px, py, size, size);
        }

        // floor line between the legs
        if (k % 2 === 0) {
          ctx.fillStyle = '#e63030';
          ctx.globalAlpha = alpha * 0.75;
          for (let i = 0; i <= 40; i++) {
            const x = -1 + (i / 40) * 2;
            ctx.fillRect(cx + x * s, cy + LEGS * s, 1.4, 1.4);
          }
          ctx.fillStyle = '#ffffff';
        }
      }

      // rails running down the corridor, through the same points of every arch
      for (let r = 0; r < RAILS.length; r++) {
        const [ax, ay] = archPoint(RAILS[r]);
        for (let j = 0; j < RAIL_STEPS; j++) {
          const z = 1 - ((j / RAIL_STEPS + t * 0.028) % 1);
          const depth = 0.06 + z * 2.4;
          const s = unit / (depth * 2.2);
          const a = Math.max(0, Math.min((1 - z) * 3.2, (z - 0.02) * 9, 1));
          const px = cx + ax * s;
          const py = cy + ay * s;
          if (a < 0.02 || px < 0 || px > w || py < 0 || py > h) continue;
          ctx.globalAlpha = a * 0.35;
          ctx.fillRect(px, py, 1, 1);
        }
      }

      for (const p of dust) {
        p.z -= 0.0009 * p.s;
        if (p.z <= 0.02) p.z = 1;
        const s = 1 / p.z;
        const px = cx + (p.x - 0.5) * w * 0.5 * s;
        const py = cy + (p.y - 0.5) * h * 0.5 * s;
        if (px < 0 || px > w || py < 0 || py > h) continue;
        ctx.globalAlpha = Math.min(1, (1 - p.z) * 1.4) * 0.5;
        const size = Math.min(3, 0.6 + s * 0.25);
        ctx.fillRect(px, py, size, size);
      }
      ctx.globalAlpha = 1;
    };

    const loop = (time: number) => {
      if (visible && time - lastFrame >= FRAME_MS) {
        lastFrame = time;
        draw(time);
      }
      raf = requestAnimationFrame(loop);
    };

    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(4000);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    if (reduce) {
      draw(4000);
    } else {
      window.addEventListener('pointermove', onPointer, { passive: true });
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
