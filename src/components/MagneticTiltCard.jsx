import React, { useState } from 'react';

/**
 * 3D perspective tilt card with cursor-following radial spotlight.
 */
export default function MagneticTiltCard({
  children,
  accent = 'rgba(56, 189, 248, 0.2)',
  className = '',
  style = {},
  onClick,
  onMouseEnter,
}) {
  const [transform, setTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = (x / rect.width) * 100;
    const py = (y / rect.height) * 100;

    const rotY = ((x - rect.width / 2) / (rect.width / 2)) * 7;
    const rotX = -((y - rect.height / 2) / (rect.height / 2)) * 7;

    setTransform(
      `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`
    );
    setSpot({ x: px, y: py });
  };

  const handleLeave = () => {
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  };

  return (
    <div
      className={`tilt-card ${className}`}
      style={{
        transform,
        transition: 'transform 0.18s ease-out, border-color 0.3s ease, box-shadow 0.35s ease',
        ...style,
      }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseEnter={onMouseEnter}
      onClick={onClick}
    >
      <div
        className="tilt-card-spotlight"
        style={{
          background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, ${accent}, transparent 65%)`,
        }}
      />
      <div style={{ position: 'relative', zIndex: 2, height: '100%' }}>{children}</div>
    </div>
  );
}
