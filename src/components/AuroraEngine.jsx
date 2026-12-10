import React, { useEffect, useRef } from 'react';

const PANTONE_2010_SPRING = [
  'rgba(116, 193, 186, 0.85)', // #74C1BA
  'rgba(196, 55, 76, 0.80)',  // #C4374C
  'rgba(230, 158, 138, 0.82)', // #E69E8A
  'rgba(181, 137, 184, 0.85)', // #B589B8
  'rgba(189, 164, 148, 0.78)', // #BDA494
  'rgba(244, 230, 122, 0.84)', // #F4E67A
  'rgba(62, 120, 186, 0.85)',  // #3E78BA
  'rgba(247, 229, 205, 0.82)', // #F7E5CD
  'rgba(139, 144, 107, 0.76)', // #8B906B
  'rgba(192, 185, 160, 0.78)', // #C0B9A0
];

/**
 * High-performance Aurora Physics Engine:
 * 1. Renders all 10 Pantone 2010 Spring color clouds onto a tiny 180x100 canvas
 *    stretched to 100vw x 100vh (hardware bilinear upscaling = silky smooth blur at <0.4ms/frame).
 * 2. Syncs 4 primary orb coordinates (--a1x/y .. --a4x/y) to CSS at 30fps for
 *    synced text/buttons with zero CSS blur overhead.
 * 3. Applies radial repulsion + tangential vortex circulation around the mouse cursor.
 */
export default function AuroraEngine() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext('2d') : null;
    const W = 180;
    const H = 100;

    const orbs = PANTONE_2010_SPRING.map((color, i) => ({
      color,
      baseX: 15 + ((i * 29) % 70),
      baseY: 15 + ((i * 43) % 70),
      x: 50,
      y: 50,
      vx: 0,
      vy: 0,
      freqX: 0.19 + i * 0.037,
      freqY: 0.23 + i * 0.031,
      phaseX: i * 1.17,
      phaseY: i * 2.03,
      ampX: 24 + (i % 3) * 8,
      ampY: 22 + ((i + 1) % 3) * 9,
      radius: 42 + (i % 3) * 8,
      swirlDir: i % 2 === 0 ? 1 : -1,
    }));

    const mouse = { x: 50, y: 50, active: false, vx: 0, vy: 0, lastX: 50, lastY: 50 };

    const onMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 100;
      const ny = (e.clientY / window.innerHeight) * 100;
      mouse.vx = nx - mouse.lastX;
      mouse.vy = ny - mouse.lastY;
      mouse.lastX = nx;
      mouse.lastY = ny;
      mouse.x = nx;
      mouse.y = ny;
      mouse.active = true;
    };

    const onLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    let animId;
    const start = performance.now();
    let frame = 0;

    const tick = (now) => {
      animId = requestAnimationFrame(tick);
      const t = (now - start) * 0.001;
      frame++;

      mouse.vx *= 0.9;
      mouse.vy *= 0.9;

      if (ctx) {
        ctx.clearRect(0, 0, W, H);
        ctx.globalCompositeOperation = 'screen';
      }

      for (let i = 0; i < orbs.length; i++) {
        const o = orbs[i];

        const targetX =
          o.baseX +
          Math.sin(t * o.freqX + o.phaseX) * o.ampX +
          Math.cos(t * (o.freqX * 0.53) - o.phaseY) * 11;
        const targetY =
          o.baseY +
          Math.cos(t * o.freqY + o.phaseY) * o.ampY +
          Math.sin(t * (o.freqY * 0.61) + o.phaseX) * 11;

        o.vx += (targetX - o.x) * 0.035;
        o.vy += (targetY - o.y) * 0.035;

        if (mouse.active) {
          const dx = o.x - mouse.x;
          const dy = o.y - mouse.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          const radius = 38;

          if (dist < radius) {
            const strength = Math.pow(1 - dist / radius, 1.35);
            const nx = dx / dist;
            const ny = dy / dist;

            const push = strength * 3.4;
            o.vx += nx * push;
            o.vy += ny * push;

            const swirl = strength * 2.6 * o.swirlDir;
            o.vx += -ny * swirl + mouse.vx * strength * 0.35;
            o.vy += nx * swirl + mouse.vy * strength * 0.35;
          }
        }

        o.vx *= 0.86;
        o.vy *= 0.86;
        o.x += o.vx;
        o.y += o.vy;

        // Draw onto low-res GPU-upscaled canvas
        if (ctx) {
          const cx = (o.x / 100) * W;
          const cy = (o.y / 100) * H;
          const r = (o.radius / 100) * W;
          const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
          grad.addColorStop(0, o.color);
          grad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = grad;
          ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
        }

        // Sync 4 primary orbs to CSS at 30fps (every 2nd frame) for lightweight text/button sync
        if (i < 4 && frame % 2 === 0) {
          root.style.setProperty(`--a${i + 1}x`, `${o.x.toFixed(1)}%`);
          root.style.setProperty(`--a${i + 1}y`, `${o.y.toFixed(1)}%`);
        }
      }
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={180}
      height={100}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.19,
      }}
    />
  );
}
