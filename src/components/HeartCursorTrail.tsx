import React, { useEffect, useRef } from 'react';

interface HeartParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vr: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
}

const PINK_PALETTE = [
  '#E75480',
  '#F472B6',
  '#FB7185',
  '#F9A8D4',
  '#FF4D6D',
  '#FDA4AF',
];

function drawHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rotation: number,
  color: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = Math.max(0, alpha);
  ctx.fillStyle = color;

  const s = size * 0.5;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(-s * 0.1, -s * 0.45, -s * 1.15, -s * 0.45, -s * 1.15, s * 0.25);
  ctx.bezierCurveTo(-s * 1.15, s * 0.85, -s * 0.25, s * 1.25, 0, s * 1.55);
  ctx.bezierCurveTo(s * 0.25, s * 1.25, s * 1.15, s * 0.85, s * 1.15, s * 0.25);
  ctx.bezierCurveTo(s * 1.15, -s * 0.45, s * 0.1, -s * 0.45, 0, s * 0.35);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export const HeartCursorTrail: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles: HeartParticle[] = [];
    let rafId: number | null = null;
    let lastSpawnX = -999;
    let lastSpawnY = -999;
    let lastTime = 0;

    // Auto-recognize coarse/touch vs fine pointer for optimal particle sizing & spacing
    const isCoarsePointer =
      window.matchMedia('(pointer: coarse)').matches ||
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const renderLoop = (now: number) => {
      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
      lastTime = now;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const progress = p.life / p.maxLife;
        p.x += p.vx * dt * 60;
        p.y += p.vy * dt * 60;
        p.vy -= 0.018 * dt * 60; // gentle upward float
        p.rotation += p.vr * dt * 60;
        p.alpha = (1 - progress) * 0.85;
        const currentSize = p.size * (1 - progress * 0.35);

        drawHeart(ctx, p.x, p.y, currentSize, p.rotation, p.color, p.alpha);
      }

      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(renderLoop);
      } else {
        rafId = null;
        lastTime = 0;
      }
    };

    const ensureLoop = () => {
      if (rafId === null) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(renderLoop);
      }
    };

    const spawnHearts = (x: number, y: number, count: number, burst = false) => {
      // Cap total particles for smooth 60fps on mobile devices
      if (particles.length > 90) {
        particles.splice(0, particles.length - 80);
      }

      for (let i = 0; i < count; i++) {
        const angle = burst
          ? (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6
          : -Math.PI / 2 + (Math.random() - 0.5) * 1.6;
        const speed = burst
          ? 0.9 + Math.random() * 1.4
          : 0.25 + Math.random() * 0.65;
        const baseSize = isCoarsePointer ? 9 : 7.5;

        particles.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (burst ? 0.35 : 0.25),
          size: baseSize + Math.random() * 5.5,
          rotation: (Math.random() - 0.5) * 0.6,
          vr: (Math.random() - 0.5) * 0.04,
          alpha: 0.9,
          life: 0,
          maxLife: burst ? 0.72 + Math.random() * 0.25 : 0.6 + Math.random() * 0.28,
          color: PINK_PALETTE[Math.floor(Math.random() * PINK_PALETTE.length)],
        });
      }
      ensureLoop();
    };

    const handleMove = (x: number, y: number, minDistance: number) => {
      const dx = x - lastSpawnX;
      const dy = y - lastSpawnY;
      if (dx * dx + dy * dy < minDistance * minDistance) return;

      lastSpawnX = x;
      lastSpawnY = y;
      spawnHearts(x, y, 1, false);
    };

    // Desktop Mouse / Stylus Pointer Handlers
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      handleMove(e.clientX, e.clientY, 14);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      spawnHearts(e.clientX, e.clientY, 4, true);
    };

    // Mobile Touch Handlers
    const onTouchStart = (e: TouchEvent) => {
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        lastSpawnX = t.clientX;
        lastSpawnY = t.clientY;
        spawnHearts(t.clientX, t.clientY, 4, true);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const t = e.touches[0];
        handleMove(t.clientX, t.clientY, 16);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-50"
    />
  );
};
