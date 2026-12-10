import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function HeroSection() {
  const [mouse, setMouse] = useState({ x: 50, y: 40 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        paddingTop: 108,
        position: 'relative',
        zIndex: 2,
        overflow: 'hidden',
      }}
    >
      {/* Subtle slow-drifting + mouse-reactive Pantone 2010 Spring Aurora Mist */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: `radial-gradient(${hovered ? '680px' : '520px'} circle at ${mouse.x}% ${mouse.y}%, rgba(116,193,186,0.12), rgba(181,137,184,0.08) 32%, rgba(196,55,76,0.06) 58%, transparent 78%)`,
          transition: 'background 0.45s ease-out',
          zIndex: 0,
        }}
      />

      <div className="wrap">
        {/* Top Metadata Strip */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            paddingBottom: 22,
            borderBottom: '1px solid var(--line)',
            marginBottom: 52,
          }}
        >
          <span className="volt-tag">● JASPER, FLORIDA // PORTFOLIO REV.2026</span>
          <span className="spec-label">
            SYSTEMS DEVELOPER · LANGUAGE CREATOR · NEUROLOGY STUDENT
          </span>
        </div>

        {/* Clean, Expansive Editorial Hero (No 3D Widget on Landing) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{
            paddingBottom: 78,
            maxWidth: 1060,
          }}
        >
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.8rem, 6.4vw, 5.8rem)',
              fontWeight: 800,
              lineHeight: 0.94,
              letterSpacing: '-0.04em',
              textTransform: 'uppercase',
              marginBottom: 32,
            }}
          >
            ARCHITECTING{' '}
            <span className="editorial-serif aurora-text">systems,</span>
            <br />
            LANGUAGES &amp;{' '}
            <span className="editorial-serif aurora-text">human</span> CARE.
          </h1>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 32,
              alignItems: 'end',
            }}
          >
            <p
              style={{
                color: 'var(--ink-dim)',
                fontSize: '1.08rem',
                lineHeight: 1.7,
                maxWidth: 620,
              }}
            >
              {profile.bio}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'flex-start' }}>
              <a href="#apps" className="btn-volt">
                INSPECT WORKS <ArrowDownRight size={15} />
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-wire"
              >
                GITHUB @JQACKKK <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Kinetic Telemetry Marquee */}
      <div
        style={{
          borderTop: '1px solid var(--line)',
          borderBottom: '1px solid var(--line)',
          padding: '13px 0',
          overflow: 'hidden',
          background: '#08090c',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 36,
                paddingRight: 36,
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.16em',
                color: 'var(--ink-dim)',
                whiteSpace: 'nowrap',
              }}
            >
              <span>RAVYNOS CORE DEV</span>
              <span className="aurora-text">✦</span>
              <span>RAVYNOS-HIG AUTHOR</span>
              <span className="aurora-text">✦</span>
              <span>Y# LANGUAGE DESIGNER</span>
              <span className="aurora-text">✦</span>
              <span>SANGAIA.ORG FOUNDER</span>
              <span className="aurora-text">✦</span>
              <span>19 PROGRAMMING LANGUAGES</span>
              <span className="aurora-text">✦</span>
              <span>ENGLISH · 中文 · ESPERANTO</span>
              <span className="aurora-text">✦</span>
              <span>ASSOCIATE IN NEUROLOGY</span>
              <span className="aurora-text">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
