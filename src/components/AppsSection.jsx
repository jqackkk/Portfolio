import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import WebGLDitherStage from './WebGLDitherStage';
import { projects } from '../data/portfolioData';

export default function AppsSection() {
  const [selected, setSelected] = useState(projects[0]);

  return (
    <section id="apps" className="chapter">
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
              [01] // INDEX OF SYSTEMS &amp; APPS
            </div>
            <h2 className="editorial-h2">
              SELECTED <span className="editorial-serif aurora-text">works</span>
            </h2>
          </div>
          <span className="spec-label">HOVER OR SELECT ROW TO MORPH 3D SPECIMEN</span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 36,
            alignItems: 'start',
          }}
        >
          {/* Left: Brutalist-Refined Interactive Index Rows */}
          <div style={{ borderTop: '1px solid var(--line)' }}>
            {projects.map((proj, idx) => {
              const isSel = selected.id === proj.id;
              return (
                <motion.div
                  key={proj.id}
                  data-interactive="true"
                  onMouseEnter={() => setSelected(proj)}
                  onClick={() => setSelected(proj)}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  style={{
                    borderBottom: '1px solid var(--line)',
                    padding: '22px 16px',
                    cursor: 'pointer',
                    background: isSel
                      ? 'linear-gradient(125deg, rgba(116,193,186,0.08), rgba(181,137,184,0.06), rgba(196,55,76,0.05))'
                      : 'transparent',
                    borderLeft: isSel ? '3px solid #74C1BA' : '3px solid transparent',
                    transition: 'background 0.2s ease, border-color 0.2s ease',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      gap: 12,
                      marginBottom: 6,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
                      <span
                        className={isSel ? 'aurora-text' : undefined}
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.75rem',
                          color: isSel ? undefined : 'var(--ink-muted)',
                        }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3
                        className={isSel ? 'aurora-text' : undefined}
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.45rem',
                          fontWeight: 800,
                          letterSpacing: '-0.02em',
                          color: isSel ? undefined : 'var(--ink)',
                        }}
                      >
                        {proj.title}
                      </h3>
                    </div>

                    <a
                      href={proj.liveUrl || proj.url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open ${proj.title}`}
                      className={isSel ? 'aurora-text' : undefined}
                      style={{
                        color: isSel ? undefined : 'var(--ink-dim)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        textDecoration: 'none',
                      }}
                    >
                      OPEN <ArrowUpRight size={14} />
                    </a>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 8,
                      paddingLeft: 32,
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      color: 'var(--ink-dim)',
                    }}
                  >
                    <span>{proj.org}</span>
                    <span>{proj.role}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right: Sticky 3D Specimen + Spec Readout */}
          <div style={{ position: 'sticky', top: 84 }}>
            <WebGLDitherStage
              shape={selected.shape}
              specCode={`SPEC-${selected.id.toUpperCase()} // ${selected.category.toUpperCase()}`}
              height={340}
              defaultMode="cad"
              onMorph={() => {
                const idx = projects.findIndex((p) => p.id === selected.id);
                setSelected(projects[(idx + 1) % projects.length]);
              }}
            />

            <div
              style={{
                border: '1px solid var(--line-strong)',
                borderTop: 'none',
                padding: 24,
                background: '#08090c',
              }}
            >
              <div className="spec-label aurora-text" style={{ marginBottom: 8 }}>
                {selected.org} · {selected.role}
              </div>
              <p
                style={{
                  color: 'var(--ink)',
                  fontSize: '0.96rem',
                  lineHeight: 1.65,
                  marginBottom: 18,
                }}
              >
                {selected.summary}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
                {selected.highlights.map((h) => (
                  <span
                    key={h}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.7rem',
                      padding: '4px 9px',
                      border: '1px solid var(--line)',
                      color: 'var(--ink-dim)',
                    }}
                  >
                    {h}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <a
                  href={selected.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-volt"
                  style={{ padding: '10px 16px', fontSize: '0.72rem' }}
                >
                  GITHUB REPO <ArrowUpRight size={14} />
                </a>
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-wire"
                    style={{ padding: '10px 16px', fontSize: '0.72rem' }}
                  >
                    VISIT SANGAIA.ORG <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
