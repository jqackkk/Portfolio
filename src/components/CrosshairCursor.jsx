import React, { useEffect, useRef } from 'react';

/**
 * Hardware-accelerated precision crosshair HUD cursor.
 * Updates transform directly via DOM ref (zero React re-renders on mousemove).
 */
export default function CrosshairCursor() {
  const wrapRef = useRef(null);
  const boxRef = useRef(null);
  const coordsRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const box = boxRef.current;
    const coords = coordsRef.current;
    if (!wrap || !box || !coords) return;

    const onMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      wrap.style.opacity = '1';
      wrap.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      coords.textContent = `${Math.round(x)},${Math.round(y)}`;

      const target = e.target;
      const isInteractive = Boolean(
        target && target.closest && target.closest('a, button, input, textarea, [data-interactive="true"]')
      );

      if (isInteractive) {
        box.style.width = '34px';
        box.style.height = '34px';
        box.style.borderRadius = '50%';
        box.style.borderColor = '#74C1BA';
      } else {
        box.style.width = '20px';
        box.style.height = '20px';
        box.style.borderRadius = '0px';
        box.style.borderColor = 'rgba(242,241,236,0.5)';
      }
    };

    const onLeave = () => {
      wrap.style.opacity = '0';
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="crosshair-hud"
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        opacity: 0,
        pointerEvents: 'none',
        zIndex: 9999,
        willChange: 'transform',
      }}
    >
      <div
        ref={boxRef}
        style={{
          width: 20,
          height: 20,
          border: '1px solid rgba(242,241,236,0.5)',
          borderRadius: '0px',
          transition: 'width 0.14s ease, height 0.14s ease, border-radius 0.14s ease, border-color 0.14s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          className="aurora-bg"
          style={{
            width: 4,
            height: 4,
          }}
        />
      </div>
      <div
        ref={coordsRef}
        style={{
          position: 'absolute',
          left: 22,
          top: -8,
          fontFamily: 'var(--font-mono)',
          fontSize: '0.62rem',
          color: 'rgba(242,241,236,0.55)',
          whiteSpace: 'nowrap',
        }}
      >
        0,0
      </div>
      <style>{`
        @media (pointer: coarse) {
          .crosshair-hud { display: none !important; }
        }
      `}</style>
    </div>
  );
}
