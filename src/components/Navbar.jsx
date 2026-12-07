import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { code: '01', label: 'SYSTEMS', href: '#apps' },
  { code: '02', label: 'CAPABILITIES', href: '#capabilities' },
  { code: '03', label: 'DOSSIER', href: '#experience' },
  { code: '04', label: 'CREDENTIALS', href: '#credentials' },
  { code: '05', label: 'OUTREACH', href: '#outreach' },
  { code: '06', label: 'REVIEWS', href: '#reviews' },
];

export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30 });
  const [open, setOpen] = useState(false);
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const tick = () => {
      try {
        setTimeStr(
          new Date().toLocaleTimeString('en-US', {
            timeZone: 'America/New_York',
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
          })
        );
      } catch {
        setTimeStr('EST');
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 60,
        background: 'rgba(6, 6, 8, 0.88)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--line)',
      }}
    >
      <motion.div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 2,
          background: 'var(--volt)',
          transformOrigin: '0%',
          scaleX,
        }}
      />

      <div
        className="wrap"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 62,
          gap: 16,
        }}
      >
        <a
          href="#top"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            textDecoration: 'none',
            color: 'var(--ink)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.78rem',
            letterSpacing: '0.14em',
            fontWeight: 700,
            whiteSpace: 'nowrap',
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              background: 'var(--volt)',
              display: 'inline-block',
              flexShrink: 0,
            }}
          />
          <span>JACK_DAVENPORT</span>
          <span className="hud-coords" style={{ color: 'var(--ink-dim)', fontWeight: 400 }}>
            // 30.52°N 82.95°W · {timeStr}
          </span>
        </a>

        <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.12em',
                color: 'var(--ink-dim)',
                textDecoration: 'none',
                transition: 'color 0.18s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--volt)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ink-dim)')}
            >
              <span style={{ color: 'var(--ink-muted)', marginRight: 4 }}>{item.code}/</span>
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn-volt"
            style={{ padding: '7px 14px', fontSize: '0.7rem' }}
          >
            INIT_CONTACT
          </a>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label="Toggle Menu"
          onClick={() => setOpen((o) => !o)}
          style={{
            display: 'none',
            background: 'transparent',
            border: '1px solid var(--line-strong)',
            color: 'var(--ink)',
            padding: 7,
            cursor: 'pointer',
          }}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div
          style={{
            background: '#060608',
            borderTop: '1px solid var(--line)',
            padding: '16px 24px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.85rem',
                color: 'var(--ink)',
                textDecoration: 'none',
              }}
            >
              [{item.code}] {item.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 1180px) {
          .hud-coords { display: none; }
        }
        @media (max-width: 860px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
}
