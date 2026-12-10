import React from 'react';
import { motion } from 'framer-motion';
import { experience, education } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="chapter">
      <div className="wrap">
        <div style={{ marginBottom: 44 }}>
          <div className="volt-tag" style={{ marginBottom: 10 }}>
            [03] // FIELD &amp; ACADEMIC DOSSIER
          </div>
          <h2 className="editorial-h2">
            EXPERIENCE &amp; <span className="editorial-serif aurora-text">neurology</span>
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 36,
          }}
        >
          {/* Work Experience */}
          <div>
            <div className="spec-label" style={{ marginBottom: 16 }}>
              WORK HISTORY // 2018 – PRESENT
            </div>
            <div style={{ borderTop: '1px solid var(--line)' }}>
              {experience.map((job, idx) => (
                <motion.div
                  key={job.role + job.org}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  style={{
                    borderBottom: '1px solid var(--line)',
                    padding: '22px 0',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 8,
                      marginBottom: 4,
                    }}
                  >
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
                      {job.role}
                    </h3>
                    <span className="aurora-text" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 600 }}>
                      {job.period}
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      color: 'var(--ink-dim)',
                      marginBottom: 12,
                    }}
                  >
                    {job.org} · {job.location}
                  </div>
                  <ul
                    style={{
                      paddingLeft: 18,
                      color: 'var(--ink-dim)',
                      fontSize: '0.9rem',
                      lineHeight: 1.6,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 5,
                    }}
                  >
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="spec-label" style={{ marginBottom: 16 }}>
              ACADEMIC TRACK // NFC &amp; HCHS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {education.map((edu, idx) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  style={{
                    border: '1px solid var(--line-strong)',
                    padding: 26,
                    background: '#08090c',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 8,
                      marginBottom: 6,
                    }}
                  >
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                      {edu.degree}
                    </h3>
                    <span className="aurora-text" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 600 }}>
                      {edu.period}
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      color: 'var(--ink-dim)',
                      marginBottom: 14,
                    }}
                  >
                    {edu.school}
                  </div>
                  <ul
                    style={{
                      paddingLeft: 18,
                      color: 'var(--ink-dim)',
                      fontSize: '0.92rem',
                      lineHeight: 1.6,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                    }}
                  >
                    {edu.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
