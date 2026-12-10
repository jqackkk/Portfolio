import { useEffect } from 'react';

/**
 * Global 60fps Pantone 2010 Spring Aurora Physics Engine.
 * Drives 10 organic color clouds across the viewport (--a1x/y .. --a10x/y)
 * with smooth multi-frequency wandering + mouse repulsion & vortex circulation,
 * so every aurora element on the site shares the exact same synced, bending field.
 */
export default function AuroraEngine() {
  useEffect(() => {
    const root = document.documentElement;

    // 10 Pantone 2010 Spring color orbs with distinct organic frequencies & phases
    const orbs = Array.from({ length: 10 }, (_, i) => ({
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

    const tick = (now) => {
      animId = requestAnimationFrame(tick);
      const t = (now - start) * 0.001;

      mouse.vx *= 0.9;
      mouse.vy *= 0.9;

      for (let i = 0; i < orbs.length; i++) {
        const o = orbs[i];

        // Smooth, non-linear organic wandering
        const targetX =
          o.baseX +
          Math.sin(t * o.freqX + o.phaseX) * o.ampX +
          Math.cos(t * (o.freqX * 0.53) - o.phaseY) * 11;
        const targetY =
          o.baseY +
          Math.cos(t * o.freqY + o.phaseY) * o.ampY +
          Math.sin(t * (o.freqY * 0.61) + o.phaseX) * 11;

        // Spring back toward organic target
        o.vx += (targetX - o.x) * 0.035;
        o.vy += (targetY - o.y) * 0.035;

        // Mouse repulsion + vortex circulation
        if (mouse.active) {
          const dx = o.x - mouse.x;
          const dy = o.y - mouse.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          const radius = 38;

          if (dist < radius) {
            const strength = Math.pow(1 - dist / radius, 1.35);
            const nx = dx / dist;
            const ny = dy / dist;

            // Push colors away from cursor
            const push = strength * 3.4;
            o.vx += nx * push;
            o.vy += ny * push;

            // Circulate & bend tangentially around cursor
            const swirl = strength * 2.6 * o.swirlDir;
            o.vx += -ny * swirl + mouse.vx * strength * 0.35;
            o.vy += nx * swirl + mouse.vy * strength * 0.35;
          }
        }

        // Smooth damping
        o.vx *= 0.86;
        o.vy *= 0.86;
        o.x += o.vx;
        o.y += o.vy;

        root.style.setProperty(`--a${i + 1}x`, `${o.x.toFixed(2)}%`);
        root.style.setProperty(`--a${i + 1}y`, `${o.y.toFixed(2)}%`);
      }

      root.style.setProperty('--mx', `${mouse.x.toFixed(2)}%`);
      root.style.setProperty('--my', `${mouse.y.toFixed(2)}%`);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return null;
}
