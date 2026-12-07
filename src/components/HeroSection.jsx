import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import WebGLDitherStage from './WebGLDitherStage';
import { profile } from '../data/portfolioData';

const modes = [
  { id: 'os', code: 'SPEC-01 // OS KERNEL', label: 'OS & SYSTEMS', shape: 'torusKnot' },
  { id: 'neuro', code: 'SPEC-02 // NEUROLOGY', label: 'NEUROSCIENCE', shape: 'icosahedron' },
  { id: 'lang', code: 'SPEC-03 // Y# COMPILER', label: 'Y# & LANGUAGES', shape: 'dodecahedron' },
  { id: 'civic', code: 'SPEC-04 // SANGAIA.ORG', label: 'CIVIC & OUTREACH', shape: 'torus' },
];

export default function HeroSection() {
  const [modeIdx, setModeIdx] = useState(0);
  const active = modes[modeIdx];

  return (
    <section
      id="top"
      style={{
        paddingTop: 104,
        position: 'relative',
        zIndex: 2,
      }}
    >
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
            marginBottom: 38,
          }}
        >
          <span className="volt-tag">● JASPER, FLORIDA // PORTFOLIO REV.2026</span>
          <span className="spec-label">
            SYSTEMS DEVELOPER · LANGUAGE CREATOR · NEUROLOGY STUDENT
          </span>
        </div>

        {/* Asymmetric Editorial + WebGL Dither Split */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))',
            gap: 40,
            alignItems: 'stretch',
            paddingBottom: 64,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 28,
            }}
          >
            <div>
              <h1
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.2rem, 3.8vw, 4.0rem)',
                  fontWeight: 800,
                  lineHeight: 0.96,
                  letterSpacing: '-0.04em',
                  textTransform: 'uppercase',
                  marginBottom: 24,
                  maxWidth: '100%',
                }}
              >
                ARCHITECTING{' '}
                <span className="editorial-serif" style={{ color: 'var(--volt)' }}>
                  systems,
                </span>
                <br />
                LANGUAGES &amp;{' '}
                <span className="editorial-serif" style={{ color: 'var(--ink)' }}>
                  human
                </span>{' '}
                CARE.
              </h1>

              <p
                style={{
                  color: 'var(--ink-dim)',
                  fontSize: '1.05rem',
                  lineHeight: 1.65,
                  maxWidth: 540,
                }}
              >
                {profile.bio}
              </p>
            </div>

            <div>
              <div className="spec-label" style={{ marginBottom: 10 }}>
                SELECT SPECIMEN MODE TO MORPH 3D SHADER:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
                {modes.map((m, idx) => {
                  const isSel = idx === modeIdx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setModeIdx(idx)}
                      style={{
                        padding: '8px 14px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        letterSpacing: '0.08em',
                        border: `1px solid ${isSel ? 'var(--volt)' : 'var(--line-strong)'}`,
                        background: isSel ? 'var(--volt)' : 'transparent',
                        color: isSel ? '#060608' : 'var(--ink)',
                        fontWeight: isSel ? 700 : 500,
                        cursor: 'pointer',
                        transition: 'all 0.16s ease',
                      }}
                    >
                      [{String(idx + 1).padStart(2, '0')}] {m.label}
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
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

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1 }}
          >
            <WebGLDitherStage
              shape={active.shape}
              specCode={active.code}
              height={460}
              defaultMode="dither"
              onMorph={() => setModeIdx((i) => (i + 1) % modes.length)}
            />
          </motion.div>
        </div>
      </div>

      {/* Kinetic Telemetry Marquee */}
      <div
        style={{
          borderTop: '1px solid var(--line)',
          borderBottom: '1px solid var(--line)',
          padding: '13px 0',
          overflow: 'hidden',
          background: '#08090c',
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
              <span style={{ color: 'var(--volt)' }}>✦</span>
              <span>RAVYNOS-HIG AUTHOR</span>
              <span style={{ color: 'var(--volt)' }}>✦</span>
              <span>Y# LANGUAGE DESIGNER</span>
              <span style={{ color: 'var(--volt)' }}>✦</span>
              <span>SANGAIA.ORG FOUNDER</span>
              <span style={{ color: 'var(--volt)' }}>✦</span>
              <span>19 PROGRAMMING LANGUAGES</span>
              <span style={{ color: 'var(--volt)' }}>✦</span>
              <span>ENGLISH · 中文 · ESPERANTO</span>
              <span style={{ color: 'var(--volt)' }}>✦</span>
              <span>ASSOCIATE IN NEUROLOGY</span>
              <span style={{ color: 'var(--volt)' }}>✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
