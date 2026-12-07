import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createGeometryByShape(shape) {
  switch (shape) {
    case 'torusKnot':
      return new THREE.TorusKnotGeometry(1.15, 0.34, 140, 24);
    case 'icosahedron':
      return new THREE.IcosahedronGeometry(1.55, 1);
    case 'octahedron':
      return new THREE.OctahedronGeometry(1.65, 1);
    case 'dodecahedron':
      return new THREE.DodecahedronGeometry(1.55, 0);
    case 'torus':
      return new THREE.TorusGeometry(1.25, 0.42, 24, 90);
    case 'tetrahedron':
      return new THREE.TetrahedronGeometry(1.75, 1);
    default:
      return new THREE.TorusKnotGeometry(1.15, 0.34, 140, 24);
  }
}

/**
 * Interactive Three.js 3D sculpture that changes geometry, color,
 * wireframe/solid energy, and spin on user hover, click, or drag.
 */
export default function Interactive3DArtifact({
  shape = 'torusKnot',
  accent = '#38bdf8',
  height = 380,
  label = 'Interactive 3D Core',
  onShapeCycle,
}) {
  const containerRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const stateRef = useRef({
    hovered: false,
    wireframe: false,
    pointerX: 0,
    pointerY: 0,
    isDragging: false,
    dragRotX: 0,
    dragRotY: 0,
    lastX: 0,
    lastY: 0,
    pulse: 0,
  });

  useEffect(() => {
    stateRef.current.hovered = hovered;
  }, [hovered]);

  useEffect(() => {
    stateRef.current.wireframe = wireframe;
  }, [wireframe]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 5.2;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(accent, 3.2, 25);
    keyLight.position.set(4, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight('#a78bfa', 2.4, 25);
    rimLight.position.set(-4, -3, 3);
    scene.add(rimLight);

    const geometry = createGeometryByShape(shape);
    const coreMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(accent),
      metalness: 0.58,
      roughness: 0.22,
      wireframe: stateRef.current.wireframe,
      emissive: new THREE.Color(accent),
      emissiveIntensity: 0.2,
    });
    const mesh = new THREE.Mesh(geometry, coreMat);
    scene.add(mesh);

    // Outer orbital wireframe halo
    const haloGeo = new THREE.IcosahedronGeometry(2.15, 1);
    const haloMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(accent),
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    scene.add(halo);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
    };
    window.addEventListener('resize', onResize);

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      const s = stateRef.current;

      coreMat.wireframe = s.wireframe;
      s.pulse = Math.max(0, s.pulse - dt * 2.5);

      const speed = s.hovered ? 1.45 : 0.45;
      mesh.rotation.y += dt * speed;
      mesh.rotation.x += dt * (speed * 0.45);

      // Smoothly blend in pointer / drag offsets
      mesh.rotation.y += (s.pointerX * 0.5 + s.dragRotY - mesh.rotation.y) * 0.04;
      mesh.rotation.x += (s.pointerY * 0.5 + s.dragRotX - mesh.rotation.x) * 0.04;

      const targetScale = (s.hovered ? 1.12 : 1.0) + s.pulse * 0.22;
      mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);

      halo.rotation.y -= dt * 0.25;
      halo.rotation.z += dt * 0.18;
      haloMat.opacity = s.hovered ? 0.34 : 0.15;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      coreMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      renderer.dispose();
    };
  }, [shape, accent, height]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    stateRef.current.pointerX = nx;
    stateRef.current.pointerY = ny;

    if (stateRef.current.isDragging) {
      const dx = e.clientX - stateRef.current.lastX;
      const dy = e.clientY - stateRef.current.lastY;
      stateRef.current.dragRotY += dx * 0.015;
      stateRef.current.dragRotX += dy * 0.015;
      stateRef.current.lastX = e.clientX;
      stateRef.current.lastY = e.clientY;
    }
  };

  const handlePointerDown = (e) => {
    stateRef.current.isDragging = true;
    stateRef.current.lastX = e.clientX;
    stateRef.current.lastY = e.clientY;
    stateRef.current.pulse = 1;
  };

  const handlePointerUp = () => {
    stateRef.current.isDragging = false;
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: `${height}px`,
        borderRadius: '24px',
        background: 'radial-gradient(circle at center, rgba(56,189,248,0.08), rgba(5,7,13,0.4) 70%)',
        border: `1px solid ${hovered ? accent : 'rgba(148,163,184,0.18)'}`,
        overflow: 'hidden',
        cursor: 'grab',
        transition: 'border-color 0.25s ease, box-shadow 0.3s ease',
        boxShadow: hovered ? `0 0 40px -12px ${accent}` : 'none',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        stateRef.current.isDragging = false;
      }}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onClick={() => {
        stateRef.current.pulse = 1;
        if (onShapeCycle) onShapeCycle();
      }}
    >
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />

      <div
        style={{
          position: 'absolute',
          bottom: 14,
          left: 16,
          right: 16,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pointerEvents: 'none',
          gap: 8,
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: 'var(--text-secondary)',
            background: 'rgba(5,7,13,0.72)',
            padding: '5px 10px',
            borderRadius: '999px',
            border: '1px solid rgba(148,163,184,0.2)',
          }}
        >
          {label} · Drag or Click
        </span>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setWireframe((w) => !w);
          }}
          style={{
            pointerEvents: 'auto',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: '#fff',
            background: 'rgba(5,7,13,0.82)',
            padding: '5px 11px',
            borderRadius: '999px',
            border: `1px solid ${accent}`,
            cursor: 'pointer',
          }}
        >
          {wireframe ? 'Solid Mesh' : 'Wireframe'}
        </button>
      </div>
    </div>
  );
}
