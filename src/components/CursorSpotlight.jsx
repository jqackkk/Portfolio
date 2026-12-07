import React, { useEffect, useState } from 'react';

export default function CursorSpotlight() {
  const [pos, setPos] = useState({ x: -300, y: -300 });

  useEffect(() => {
    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        left: pos.x,
        top: pos.y,
        width: 440,
        height: 440,
        transform: 'translate(-50%, -50%)',
        borderRadius: '50%',
        background:
          'radial-gradient(circle, rgba(56, 189, 248, 0.085) 0%, rgba(167, 139, 250, 0.04) 40%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 1,
        transition: 'left 0.08s ease-out, top 0.08s ease-out',
      }}
    />
  );
}
