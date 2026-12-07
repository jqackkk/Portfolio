import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { outreach, initialReviews } from '../data/portfolioData';

export default function OutreachAndReviewsSection() {
  const [reviews, setReviews] = useState(initialReviews);
  const [showForm, setShowForm] = useState(false);
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('');
  const [quote, setQuote] = useState('');

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!author.trim() || !quote.trim()) return;
    setReviews((prev) => [
      {
        id: `custom-${Date.now()}`,
        author: author.trim(),
        role: role.trim() || 'Collaborator / Community Member',
        rating: 5,
        quote: quote.trim(),
        isSample: false,
      },
      ...prev,
    ]);
    setAuthor('');
    setRole('');
    setQuote('');
    setShowForm(false);
  };

  return (
    <>
      <section id="outreach" className="chapter">
        <div className="wrap">
          <div style={{ marginBottom: 40 }}>
            <div className="volt-tag" style={{ marginBottom: 10 }}>
              [05] // COMMUNITY OUTREACH · JASPER, FL
            </div>
            <h2 className="editorial-h2">
              LOCAL <span className="editorial-serif" style={{ color: 'var(--volt)' }}>impact</span>
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
              borderTop: '1px solid var(--line)',
              borderLeft: '1px solid var(--line)',
            }}
          >
            {outreach.map((item, idx) => (
              <motion.div
                key={item.title}
                data-interactive="true"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ backgroundColor: 'rgba(212, 255, 0, 0.05)' }}
                style={{
                  padding: 26,
                  borderRight: '1px solid var(--line)',
                  borderBottom: '1px solid var(--line)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 14,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--volt)' }}>
                    [{item.tag.toUpperCase()}]
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--ink-dim)' }}>
                    {item.schedule}
                  </span>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.22rem' }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--ink-dim)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="chapter">
        <div className="wrap">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: 20,
              marginBottom: 40,
            }}
          >
            <div>
              <div className="volt-tag" style={{ marginBottom: 10 }}>
                [06] // REVIEWS &amp; ENDORSEMENTS
              </div>
              <h2 className="editorial-h2">
                FIELD <span className="editorial-serif" style={{ color: 'var(--volt)' }}>feedback</span>
              </h2>
            </div>

            <button
              type="button"
              className="btn-volt"
              onClick={() => setShowForm((s) => !s)}
            >
              {showForm ? 'CLOSE FORM' : '+ ADD ENDORSEMENT'}
            </button>
          </div>

          {showForm && (
            <motion.form
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleAddReview}
              style={{
                marginBottom: 28,
                padding: 24,
                border: '1px solid var(--volt)',
                background: '#08090c',
                display: 'grid',
                gap: 14,
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: 14,
                }}
              >
                <input
                  type="text"
                  required
                  placeholder="YOUR NAME"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  style={inputStyle}
                />
                <input
                  type="text"
                  placeholder="ROLE / CONTEXT"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  style={inputStyle}
                />
              </div>
              <textarea
                required
                rows={3}
                placeholder="WRITE YOUR ENDORSEMENT..."
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                style={{ ...inputStyle, resize: 'vertical' }}
              />
              <div>
                <button type="submit" className="btn-volt">
                  PUBLISH TO LOG
                </button>
              </div>
            </motion.form>
          )}

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              borderTop: '1px solid var(--line)',
              borderLeft: '1px solid var(--line)',
            }}
          >
            {reviews.map((rev, idx) => (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                style={{
                  padding: 28,
                  borderRight: '1px solid var(--line)',
                  borderBottom: '1px solid var(--line)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 18,
                }}
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--volt)' }}>
                  ★★★★★ // LOG_{String(idx + 1).padStart(2, '0')}
                </div>
                <p
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.42rem',
                    lineHeight: 1.38,
                    color: 'var(--ink)',
                  }}
                >
                  &ldquo;{rev.quote}&rdquo;
                </p>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{rev.author}</div>
                  <div className="spec-label" style={{ fontSize: '0.68rem', marginTop: 2 }}>
                    {rev.role}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const inputStyle = {
  width: '100%',
  padding: '12px 14px',
  border: '1px solid var(--line-strong)',
  background: '#060608',
  color: 'var(--ink)',
  fontFamily: 'var(--font-mono)',
  fontSize: '0.82rem',
  outline: 'none',
};
