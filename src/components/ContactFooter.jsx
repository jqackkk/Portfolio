import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function ContactFooter() {
  return (
    <footer
      id="contact"
      className="chapter"
      style={{
        paddingBottom: 42,
        background: '#050507',
      }}
    >
      <div className="wrap">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 32,
            marginBottom: 48,
          }}
        >
          <div>
            <div className="volt-tag" style={{ marginBottom: 12 }}>
              [07] // DIRECT TRANSMISSION
            </div>
            <h2 className="editorial-h2">
              LET&apos;S BUILD <span className="editorial-serif" style={{ color: 'var(--volt)' }}>together</span>
            </h2>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a href={`mailto:${profile.email}`} className="btn-volt">
              {profile.email} <ArrowUpRight size={15} />
            </a>
            <a href={`tel:${profile.phone}`} className="btn-wire">
              {profile.phone}
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-wire"
            >
              GITHUB <ArrowUpRight size={15} />
            </a>
            <a
              href="https://sangaia.org"
              target="_blank"
              rel="noreferrer"
              className="btn-wire"
            >
              SANGAIA.ORG <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid var(--line)',
            paddingTop: 20,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 12,
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: 'var(--ink-muted)',
          }}
        >
          <span>© {new Date().getFullYear()} JACK DAVENPORT // JASPER, FLORIDA</span>
          <span>REACT · THREE.JS WEBGL ASCII-DITHER · FRAMER MOTION</span>
        </div>
      </div>
    </footer>
  );
}
