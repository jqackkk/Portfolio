import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const ASCII_CHARS = ' .:-=+*#%@';

function buildGeometry(shape) {
  switch (shape) {
    case 'torusKnot':
      return new THREE.TorusKnotGeometry(1.12, 0.34, 128, 22);
    case 'icosahedron':
      return new THREE.IcosahedronGeometry(1.55, 1);
    case 'octahedron':
      return new THREE.OctahedronGeometry(1.62, 1);
    case 'dodecahedron':
      return new THREE.DodecahedronGeometry(1.52, 0);
    case 'torus':
      return new THREE.TorusGeometry(1.22, 0.42, 24, 80);
    case 'tetrahedron':
      return new THREE.TetrahedronGeometry(1.75, 1);
    default:
      return new THREE.TorusKnotGeometry(1.12, 0.34, 128, 22);
  }
}

/**
 * Real-time Three.js 3D Specimen Engine with 3 interactive render modes:
 * - ASCII DITHER: live WebGL-to-ASCII luminance matrix
 * - CAD WIRE: stark engineering wireframe + point-cloud vertices
 * - OBSIDIAN: high-contrast metallic specular mesh
 */
export default function WebGLDitherStage({
  shape = 'torusKnot',
  specCode = 'SPEC-01 // CORE',
  height = 430,
  defaultMode = 'dither',
  onMorph,
}) {
  const hostRef = useRef(null);
  const asciiCanvasRef = useRef(null);
  const [mode, setMode] = useState(defaultMode); // 'dither' | 'cad' | 'obsidian'
  const [hovered, setHovered] = useState(false);

  const stateRef = useRef({
    mode: defaultMode,
    hovered: false,
    px: 0,
    py: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    rotX: 0.25,
    rotY: 0.4,
    pulse: 0,
  });

  useEffect(() => {
    stateRef.current.mode = mode;
  }, [mode]);

  useEffect(() => {
    stateRef.current.hovered = hovered;
  }, [hovered]);

  useEffect(() => {
    const container = hostRef.current;
    const asciiCanvas = asciiCanvasRef.current;
    if (!container || !asciiCanvas) return;

    const width = container.clientWidth || 440;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 5.0;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x74c1ba, 3.2, 20);
    rimLight.position.set(-4, -3, 3);
    scene.add(rimLight);

    const geo = buildGeometry(shape);

    const solidMat = new THREE.MeshStandardMaterial({
      color: 0xe6e5df,
      metalness: 0.72,
      roughness: 0.22,
    });
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x74c1ba,
      wireframe: true,
      transparent: true,
      opacity: 0.78,
    });
    const pointsMat = new THREE.PointsMaterial({
      color: 0xf2f1ec,
      size: 0.045,
      transparent: true,
      opacity: 0.85,
    });

    const solidMesh = new THREE.Mesh(geo, solidMat);
    const wireMesh = new THREE.Mesh(geo, wireMat);
    const pointsMesh = new THREE.Points(geo, pointsMat);

    scene.add(solidMesh);
    scene.add(wireMesh);
    scene.add(pointsMesh);

    // Offscreen low-res sampler for crisp ASCII Dither
    const sampleCols = Math.max(48, Math.floor(width / 8.5));
    const sampleRows = Math.max(26, Math.floor(height / 14));
    const offscreen = document.createElement('canvas');
    offscreen.width = sampleCols;
    offscreen.height = sampleRows;
    const offCtx = offscreen.getContext('2d', { willReadFrequently: true });

    const asciiCtx = asciiCanvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    asciiCanvas.width = width * dpr;
    asciiCanvas.height = height * dpr;
    asciiCtx.scale(dpr, dpr);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 440;
      camera.aspect = w / height;
      camera.updateProjectionMatrix();
      renderer.setSize(w, height);
      asciiCanvas.width = w * dpr;
      asciiCanvas.height = height * dpr;
      asciiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    window.addEventListener('resize', onResize);

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = clock.getDelta();
      const s = stateRef.current;

      s.pulse = Math.max(0, s.pulse - dt * 2.4);
      const speed = s.hovered ? 0.95 : 0.35;

      if (!s.dragging) {
        s.rotY += dt * speed;
        s.rotX += dt * (speed * 0.32);
      }

      const targetRotY = s.rotY + s.px * 0.55;
      const targetRotX = s.rotX + s.py * 0.4;
      const scale = (s.hovered ? 1.07 : 1.0) + s.pulse * 0.22;

      [solidMesh, wireMesh, pointsMesh].forEach((m) => {
        m.rotation.y += (targetRotY - m.rotation.y) * 0.1;
        m.rotation.x += (targetRotX - m.rotation.x) * 0.1;
        m.scale.setScalar(scale);
      });

      if (s.mode === 'cad') {
        solidMesh.visible = false;
        wireMesh.visible = true;
        pointsMesh.visible = true;
        renderer.domElement.style.opacity = '1';
        asciiCanvas.style.opacity = '0';
      } else if (s.mode === 'obsidian') {
        solidMesh.visible = true;
        wireMesh.visible = false;
        pointsMesh.visible = false;
        renderer.domElement.style.opacity = '1';
        asciiCanvas.style.opacity = '0';
      } else {
        // 'dither' mode: render solid mesh offscreen -> draw ASCII matrix
        solidMesh.visible = true;
        wireMesh.visible = false;
        pointsMesh.visible = false;
        renderer.domElement.style.opacity = '0.06';
        asciiCanvas.style.opacity = '1';
      }

      renderer.render(scene, camera);

      if (s.mode === 'dither') {
        const w = container.clientWidth || 440;
        offCtx.clearRect(0, 0, sampleCols, sampleRows);
        offCtx.drawImage(renderer.domElement, 0, 0, sampleCols, sampleRows);
        const pixels = offCtx.getImageData(0, 0, sampleCols, sampleRows).data;

        asciiCtx.clearRect(0, 0, w, height);
        const cellW = w / sampleCols;
        const cellH = height / sampleRows;
        asciiCtx.font = `600 ${Math.floor(cellH * 0.92)}px "JetBrains Mono", monospace`;
        asciiCtx.textBaseline = 'top';

        for (let y = 0; y < sampleRows; y++) {
          for (let x = 0; x < sampleCols; x++) {
            const idx = (y * sampleCols + x) * 4;
            const a = pixels[idx + 3];
            if (a < 22) continue;

            const lum =
              (0.299 * pixels[idx] + 0.587 * pixels[idx + 1] + 0.114 * pixels[idx + 2]) / 255;
            const charIdx = Math.min(
              ASCII_CHARS.length - 1,
              Math.floor(lum * (ASCII_CHARS.length - 1))
            );
            const ch = ASCII_CHARS[charIdx];
            if (ch === ' ') continue;

            const auroraStops = ['#74C1BA', '#C4374C', '#E69E8A', '#B589B8', '#F4E67A', '#3E78BA'];
            asciiCtx.fillStyle =
              lum > 0.62
                ? auroraStops[(x + y) % auroraStops.length]
                : lum > 0.34
                  ? '#f2f1ec'
                  : '#6c7078';
            asciiCtx.fillText(ch, x * cellW, y * cellH);
          }
        }
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      geo.dispose();
      solidMat.dispose();
      wireMat.dispose();
      pointsMat.dispose();
      renderer.dispose();
    };
  }, [shape, height]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: `${height}px`,
        border: '1px solid var(--line-strong)',
        background: '#08090c',
        overflow: 'hidden',
        cursor: 'crosshair',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        stateRef.current.dragging = false;
      }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        stateRef.current.px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        stateRef.current.py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        if (stateRef.current.dragging) {
          stateRef.current.rotY += (e.clientX - stateRef.current.lastX) * 0.015;
          stateRef.current.rotX += (e.clientY - stateRef.current.lastY) * 0.015;
          stateRef.current.lastX = e.clientX;
          stateRef.current.lastY = e.clientY;
        }
      }}
      onPointerDown={(e) => {
        stateRef.current.dragging = true;
        stateRef.current.lastX = e.clientX;
        stateRef.current.lastY = e.clientY;
        stateRef.current.pulse = 1;
      }}
      onPointerUp={() => {
        stateRef.current.dragging = false;
      }}
      onClick={() => {
        stateRef.current.pulse = 1;
        if (onMorph) onMorph();
      }}
    >
      {/* Top-left Spec HUD */}
      <div
        className="aurora-text"
        style={{
          position: 'absolute',
          top: 10,
          left: 12,
          zIndex: 5,
          fontFamily: 'var(--font-mono)',
          fontSize: '0.68rem',
          letterSpacing: '0.12em',
          fontWeight: 700,
          backgroundColor: 'rgba(6, 6, 8, 0.86)',
          border: '1px solid var(--line)',
          padding: '4px 9px',
          pointerEvents: 'none',
        }}
      >
        {specCode}
      </div>

      {/* Top-right Render Mode Switcher */}
      <div
        style={{
          position: 'absolute',
          top: 10,
          right: 12,
          zIndex: 5,
          display: 'flex',
          gap: 4,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {[
          { id: 'dither', label: 'ASCII' },
          { id: 'cad', label: 'CAD' },
          { id: 'obsidian', label: '3D' },
        ].map((m) => {
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={active ? 'aurora-bg' : undefined}
              style={{
                padding: '4px 9px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                letterSpacing: '0.1em',
                border: `1px solid ${active ? 'rgba(247, 229, 205, 0.45)' : 'var(--line)'}`,
                background: active ? undefined : 'rgba(6,6,8,0.85)',
                color: active ? '#060608' : 'var(--ink-dim)',
                fontWeight: active ? 700 : 400,
                cursor: 'pointer',
              }}
            >
              {m.label}
            </button>
          );
        })}
      </div>

      {/* WebGL Canvas */}
      <div ref={hostRef} style={{ width: '100%', height: '100%' }} />

      {/* ASCII Dither Overlay */}
      <canvas
        ref={asciiCanvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          transition: 'opacity 0.2s ease',
        }}
      />

      {/* Bottom Telemetry Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '8px 14px',
          borderTop: '1px solid var(--line)',
          background: 'rgba(6,6,8,0.82)',
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.68rem',
          color: 'var(--ink-dim)',
          pointerEvents: 'none',
        }}
      >
        <span>DRAG TO ORBIT · CLICK TO MORPH</span>
        <span className={hovered ? 'aurora-text' : undefined} style={{ color: hovered ? undefined : 'var(--ink-dim)' }}>
          {hovered ? 'SIGNAL // ACTIVE' : 'SIGNAL // IDLE'}
        </span>
      </div>
    </div>
  );
}
