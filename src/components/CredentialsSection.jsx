import React from 'react';
import { motion } from 'framer-motion';
import { certificates, profile } from '../data/portfolioData';

export default function CredentialsSection() {
  return (
    <section id="credentials" className="chapter">
      <div className="wrap">
        <div style={{ marginBottom: 42 }}>
          <div className="volt-tag" style={{ marginBottom: 10 }}>
            [04] // VERIFIED CERTIFICATES &amp; HOLLAND CODE
          </div>
          <h2 className="editorial-h2">
            CREDENTIALS &amp; <span className="editorial-serif" style={{ color: 'var(--volt)' }}>mindset</span>
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            borderTop: '1px solid var(--line)',
            borderLeft: '1px solid var(--line)',
            marginBottom: 32,
          }}
        >
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.title}
              data-interactive="true"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              whileHover={{ backgroundColor: 'rgba(212, 255, 0, 0.05)' }}
              style={{
                padding: 28,
                borderRight: '1px solid var(--line)',
                borderBottom: '1px solid var(--line)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 16,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--volt)' }}>
                  CERT_0{i + 1}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-dim)' }}>
                  {cert.date}
                </span>
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', marginBottom: 6 }}>
                  {cert.title}
                </h3>
                <p style={{ color: 'var(--ink-dim)', fontSize: '0.9rem' }}>{cert.issuer}</p>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                CREDENTIAL_ID // {cert.credentialId}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Holland Code I-S-C Architectural Strip */}
        <div
          style={{
            border: '1px solid var(--line-strong)',
            padding: 28,
            background: '#08090c',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <div style={{ maxWidth: 520 }}>
            <div className="spec-label" style={{ color: 'var(--volt)', marginBottom: 8 }}>
              FOCUS 2 PERSONALITY &amp; VALUES ASSESSMENT
            </div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: 8 }}>
              HOLLAND CODE: I · S · C
            </h3>
            <p style={{ color: 'var(--ink-dim)', fontSize: '0.92rem', lineHeight: 1.6 }}>
              Core Values: Altruism / Helping Society, Creativity, and Prestige — analytical systems thinking paired with direct human service.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {profile.hollandCode.map((item) => (
              <div
                key={item.code}
                style={{
                  border: '1px solid var(--line-strong)',
                  padding: '14px 18px',
                  minWidth: 140,
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.8rem',
                    fontWeight: 800,
                    color: 'var(--volt)',
                  }}
                >
                  {item.code}
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{item.label}</div>
                <div className="spec-label" style={{ fontSize: '0.68rem', marginTop: 2 }}>
                  {item.subtitle}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
