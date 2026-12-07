import React, { useEffect, useState } from 'react';

/**
 * Precision engineering crosshair HUD cursor that displays live viewport coordinates
 * and expands when hovering interactive targets.
 */
export default function CrosshairCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target;
      const isInteractive = Boolean(
        target && target.closest && target.closest('a, button, [data-interactive="true"]')
      );
      setActive(isInteractive);
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="crosshair-hud"
      style={{
        position: 'fixed',
        left: pos.x,
        top: pos.y,
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    >
      <div
        style={{
          width: active ? 34 : 20,
          height: active ? 34 : 20,
          border: `1px solid ${active ? '#d4ff00' : 'rgba(242,241,236,0.45)'}`,
          borderRadius: active ? '50%' : '0px',
          transition: 'width 0.16s ease, height 0.16s ease, border-radius 0.16s ease, border-color 0.16s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            width: 3,
            height: 3,
            background: '#d4ff00',
          }}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 22,
          top: -8,
          fontFamily: 'var(--font-mono)',
          fontSize: '0.62rem',
          color: 'rgba(242,241,236,0.48)',
          whiteSpace: 'nowrap',
        }}
      >
        {Math.round(pos.x)},{Math.round(pos.y)}
      </div>
      <style>{`
        @media (pointer: coarse) {
          .crosshair-hud { display: none !important; }
        }
      `}</style>
    </div>
  );
}
