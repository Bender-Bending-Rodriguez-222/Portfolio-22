import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Particle {
  x: number;
  y: number;
  size: number;
  alpha: number;
  baseAlpha: number;
  vx: number;
  vy: number;
  depth: number;
  twinkle: boolean;
  twinkleSpeed: number;
  twinklePhase: number;
}

const PARTICLE_COUNT = 150;

export function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const particles: Particle[] = Array.from({ length: PARTICLE_COUNT }, () => {
      const baseAlpha = 0.08 + Math.random() * 0.42;
      const depth = 0.25 + Math.random() * 0.85;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() > 0.7 ? 1.85 : 1 + Math.random() * 0.55,
        alpha: baseAlpha,
        baseAlpha,
        vx: (Math.random() - 0.5) * 0.08,
        vy: -0.02 - Math.random() * 0.06,
        depth,
        twinkle: Math.random() < 0.22,
        twinkleSpeed: 0.4 + Math.random() * 1.1,
        twinklePhase: Math.random() * Math.PI * 2,
      };
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (prefersReducedMotion) {
        drawStatic();
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.fillStyle = `rgba(237, 237, 237, ${p.baseAlpha.toFixed(3)})`;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      targetMouse.x = (e.clientX / width - 0.5) * 2;
      targetMouse.y = (e.clientY / height - 0.5) * 2;
    };

    resize();
    window.addEventListener('resize', resize);

    if (prefersReducedMotion) {
      drawStatic();
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const render = (time: number) => {
      const t = time * 0.001;
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.04;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.04;

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        const alpha = p.twinkle
          ? p.baseAlpha * (0.45 + 0.55 * Math.sin(t * p.twinkleSpeed + p.twinklePhase))
          : p.baseAlpha;

        const px = p.x - currentMouse.x * 16 * p.depth;
        const py = p.y - currentMouse.y * 12 * p.depth;

        ctx.fillStyle = `rgba(237, 237, 237, ${Math.max(0.03, alpha).toFixed(3)})`;
        ctx.fillRect(px, py, p.size, p.size);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
