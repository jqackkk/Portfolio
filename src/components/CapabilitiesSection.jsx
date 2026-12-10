import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { programmingLanguages, spokenLanguages, competencies } from '../data/portfolioData';

export default function CapabilitiesSection() {
  const [selectedGroup, setSelectedGroup] = useState('All');
  const groups = ['All', ...Array.from(new Set(programmingLanguages.map((l) => l.group)))];

  const filteredLangs =
    selectedGroup === 'All'
      ? programmingLanguages
      : programmingLanguages.filter((l) => l.group === selectedGroup);

  return (
    <section id="capabilities" className="chapter">
      <div className="wrap">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 20,
            marginBottom: 42,
          }}
        >
          <div>
            <div className="volt-tag" style={{ marginBottom: 10 }}>
              [02] // TECHNICAL &amp; LINGUISTIC MATRIX
            </div>
            <h2 className="editorial-h2">
              19 LANGUAGES. <span className="editorial-serif aurora-text">3 tongues.</span>
            </h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {groups.map((g) => {
              const active = selectedGroup === g;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => setSelectedGroup(g)}
                  className={active ? 'aurora-bg' : undefined}
                  style={{
                    padding: '7px 12px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.08em',
                    border: `1px solid ${active ? 'rgba(247, 229, 205, 0.45)' : 'var(--line)'}`,
                    background: active ? undefined : 'transparent',
                    color: active ? '#060608' : 'var(--ink-dim)',
                    fontWeight: active ? 700 : 400,
                    cursor: 'pointer',
                  }}
                >
                  {g.toUpperCase()}
                </button>
              );
            })}
          </div>
        </div>

        {/* 19 Programming Languages Sharp Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(185px, 1fr))',
            borderTop: '1px solid var(--line)',
            borderLeft: '1px solid var(--line)',
            marginBottom: 48,
          }}
        >
          {filteredLangs.map((lang, i) => (
            <motion.div
              key={lang.name}
              layout
              data-interactive="true"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: i * 0.015 }}
              whileHover={{ backgroundColor: 'rgba(116, 193, 186, 0.08)' }}
              style={{
                padding: '18px 16px',
                borderRight: '1px solid var(--line)',
                borderBottom: '1px solid var(--line)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.65rem',
                  color: 'var(--ink-muted)',
                }}
              >
                LANG_{String(i + 1).padStart(2, '0')}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.12rem',
                  fontWeight: 700,
                  color: 'var(--ink)',
                }}
              >
                {lang.name}
              </span>
              <span
                className="aurora-text"
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  fontWeight: 600,
                }}
              >
                {lang.group}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Spoken Languages + Focus2 Telemetry */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 28,
          }}
        >
          <div style={{ border: '1px solid var(--line)', padding: 28, background: '#08090c' }}>
            <div className="spec-label aurora-text" style={{ marginBottom: 18 }}>
              SPOKEN &amp; CONSTRUCTED LANGUAGES
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {spokenLanguages.map((sp) => (
                <div
                  key={sp.name}
                  style={{
                    borderTop: '1px solid var(--line)',
                    paddingTop: 14,
                    display: 'grid',
                    gridTemplateColumns: '64px 1fr',
                    gap: 14,
                    alignItems: 'center',
                  }}
                >
                  <div
                    className="aurora-text"
                    style={{
                      height: 48,
                      border: '1px solid rgba(116, 193, 186, 0.5)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                    }}
                  >
                    {sp.badge}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1rem' }}>
                      {sp.name}{' '}
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.7rem',
                          color: 'var(--ink-dim)',
                          marginLeft: 6,
                        }}
                      >
                        [{sp.level}]
                      </span>
                    </div>
                    <p style={{ color: 'var(--ink-dim)', fontSize: '0.86rem', marginTop: 4 }}>
                      {sp.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ border: '1px solid var(--line)', padding: 28, background: '#08090c' }}>
            <div className="spec-label aurora-text" style={{ marginBottom: 18 }}>
              FOCUS 2 CAREER READINESS TELEMETRY (OCT 2026)
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {competencies.map((c) => (
                <div key={c.name}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      marginBottom: 5,
                    }}
                  >
                    <span>{c.name.toUpperCase()}</span>
                    <span className="aurora-text" style={{ fontWeight: 700 }}>{c.score}%</span>
                  </div>
                  <div
                    style={{
                      height: 5,
                      background: 'rgba(242,241,236,0.08)',
                      overflow: 'hidden',
                    }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${c.score}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.85, ease: 'easeOut' }}
                      className={c.score === 100 ? 'aurora-bg' : undefined}
                      style={{
                        height: '100%',
                        background: c.score === 100 ? undefined : 'var(--ink)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
