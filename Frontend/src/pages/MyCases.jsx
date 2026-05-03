import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/api';

/* ─────────────────────────────────────────────
   Helpers
───────────────────────────────────────────── */
const STATUS_STYLES = {
  open: {
    bg: 'rgba(var(--color-tertiary-rgb, 117,91,0), 0.12)',
    text: '#755b00',
    dot: '#c9a227',
    label: 'Open',
  },
  'in-progress': {
    bg: 'rgba(var(--color-primary-rgb, 7,28,54), 0.10)',
    text: '#071c36',
    dot: '#4a90e2',
    label: 'In Progress',
  },
  closed: {
    bg: 'rgba(0,0,0,0.06)',
    text: '#555',
    dot: '#aaa',
    label: 'Closed',
  },
};

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

/* ─────────────────────────────────────────────
   Skeleton Card (loading state)
───────────────────────────────────────────── */
const SkeletonCard = () => (
  <div className="skeleton-card" aria-hidden="true">
    <div className="sk-top">
      <div className="sk-badge" />
      <div className="sk-date" />
    </div>
    <div className="sk-title" />
    <div className="sk-body" />
    <div className="sk-body sk-short" />
  </div>
);

/* ─────────────────────────────────────────────
   Case Card
───────────────────────────────────────────── */
const CaseCard = ({ caseItem, index }) => {
  const navigate = useNavigate();
  const style = STATUS_STYLES[caseItem.status] || STATUS_STYLES.open;

  return (
    <article
      className="case-card"
      style={{ animationDelay: `${index * 60}ms` }}
      onClick={() => navigate('/case-details')}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate('/case-details')}
      aria-label={`Open case: ${caseItem.title}`}
    >
      {/* Card header */}
      <div className="case-card__header">
        <span className="case-card__badge" style={{ background: style.bg, color: style.text }}>
          <span className="case-card__dot" style={{ background: style.dot }} />
          {style.label}
        </span>
        <span className="case-card__date">
          {formatDate(caseItem.createdAt)}
        </span>
      </div>

      {/* Title */}
      <h2 className="case-card__title">{caseItem.title}</h2>

      {/* Description */}
      {caseItem.description && (
        <p className="case-card__desc">{caseItem.description}</p>
      )}

      {/* Footer */}
      <div className="case-card__footer">
        {caseItem.lawyer ? (
          <div className="case-card__lawyer">
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>person</span>
            <span>{caseItem.lawyer.name || 'Assigned Lawyer'}</span>
          </div>
        ) : (
          <div className="case-card__lawyer" style={{ opacity: 0.45 }}>
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>person_off</span>
            <span>No lawyer assigned</span>
          </div>
        )}
        <span className="case-card__cta">
          View Details
          <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>arrow_forward</span>
        </span>
      </div>

      {/* Decorative watermark */}
      <span
        className="material-symbols-outlined case-card__watermark"
        aria-hidden="true"
      >
        gavel
      </span>
    </article>
  );
};

/* ─────────────────────────────────────────────
   Main Page
───────────────────────────────────────────── */
const MyCases = () => {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCases = async () => {
      try {
        const res = await API.get('/cases/my');
        setCases(res.data);
      } catch (err) {
        setError(err.response?.data?.msg || 'Failed to load your cases.');
      } finally {
        setLoading(false);
      }
    };

    fetchCases();
  }, []);

  return (
    <>
      <style>{`
        /* ── Page ── */
        .mycases-page {
          min-height: 100vh;
          background: #f4f6fb;
          padding: 80px 24px 120px;
          font-family: 'Inter', sans-serif;
        }

        /* ── Hero ── */
        .mycases-hero {
          max-width: 800px;
          margin: 0 auto 48px;
          text-align: center;
        }
        .mycases-eyebrow {
          display: inline-block;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #755b00;
          background: rgba(117,91,0,0.10);
          padding: 4px 14px;
          border-radius: 999px;
          margin-bottom: 18px;
        }
        .mycases-heading {
          font-size: clamp(32px, 6vw, 56px);
          font-weight: 800;
          color: #071c36;
          line-height: 1.1;
          letter-spacing: -0.03em;
          margin-bottom: 14px;
        }
        .mycases-heading em {
          font-style: italic;
          color: #c9a227;
        }
        .mycases-subtitle {
          font-size: 16px;
          color: #071c36;
          opacity: 0.55;
          line-height: 1.6;
        }

        /* ── Stats bar ── */
        .mycases-stats {
          display: flex;
          justify-content: center;
          gap: 32px;
          margin-top: 32px;
          flex-wrap: wrap;
        }
        .mycases-stat {
          text-align: center;
        }
        .mycases-stat__num {
          font-size: 28px;
          font-weight: 800;
          color: #071c36;
          display: block;
        }
        .mycases-stat__label {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: #071c36;
          opacity: 0.45;
        }

        /* ── Grid ── */
        .mycases-grid {
          max-width: 1100px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 24px;
        }

        /* ── Case Card ── */
        .case-card {
          position: relative;
          background: #fff;
          border-radius: 20px;
          padding: 28px;
          overflow: hidden;
          cursor: pointer;
          border: 1px solid rgba(7,28,54,0.07);
          box-shadow: 0 2px 16px rgba(7,28,54,0.06);
          transition: transform 0.22s ease, box-shadow 0.22s ease;
          animation: cardIn 0.45s ease both;
        }
        .case-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(7,28,54,0.13);
        }
        .case-card:focus-visible {
          outline: 2px solid #c9a227;
          outline-offset: 2px;
        }

        @keyframes cardIn {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .case-card__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }
        .case-card__badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 4px 12px;
          border-radius: 999px;
        }
        .case-card__dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          display: inline-block;
        }
        .case-card__date {
          font-size: 11px;
          color: #071c36;
          opacity: 0.4;
          font-weight: 500;
        }
        .case-card__title {
          font-size: 20px;
          font-weight: 800;
          color: #071c36;
          line-height: 1.25;
          margin-bottom: 10px;
          letter-spacing: -0.01em;
        }
        .case-card__desc {
          font-size: 14px;
          color: #071c36;
          opacity: 0.6;
          line-height: 1.6;
          margin-bottom: 22px;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .case-card__footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 16px;
          border-top: 1px solid rgba(7,28,54,0.07);
        }
        .case-card__lawyer {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 500;
          color: #071c36;
          opacity: 0.65;
        }
        .case-card__cta {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          font-weight: 700;
          color: #071c36;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          opacity: 0;
          transform: translateX(-6px);
          transition: opacity 0.2s, transform 0.2s;
        }
        .case-card:hover .case-card__cta {
          opacity: 0.8;
          transform: translateX(0);
        }
        .case-card__watermark {
          position: absolute;
          right: -16px;
          bottom: -16px;
          font-size: 120px;
          opacity: 0.03;
          color: #071c36;
          pointer-events: none;
          user-select: none;
        }

        /* ── Skeleton ── */
        .skeleton-card {
          background: #fff;
          border-radius: 20px;
          padding: 28px;
          border: 1px solid rgba(7,28,54,0.07);
          animation: shimmer 1.6s infinite;
          background: linear-gradient(90deg, #f0f0f0 25%, #e8e8e8 50%, #f0f0f0 75%);
          background-size: 200% 100%;
        }
        @keyframes shimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        .sk-top   { display:flex; justify-content:space-between; margin-bottom:16px; }
        .sk-badge { height:22px; width:80px; border-radius:999px; background:rgba(7,28,54,0.10); }
        .sk-date  { height:14px; width:60px; border-radius:6px; background:rgba(7,28,54,0.08); }
        .sk-title { height:22px; width:70%; border-radius:8px; background:rgba(7,28,54,0.12); margin-bottom:12px; }
        .sk-body  { height:14px; border-radius:6px; background:rgba(7,28,54,0.08); margin-bottom:8px; }
        .sk-short { width:55%; }

        /* ── Empty State ── */
        .mycases-empty {
          max-width: 420px;
          margin: 0 auto;
          text-align: center;
          padding: 60px 24px;
          animation: cardIn 0.5s ease both;
        }
        .mycases-empty__icon {
          font-size: 72px;
          color: #c9a227;
          opacity: 0.55;
          margin-bottom: 20px;
          display: block;
        }
        .mycases-empty__title {
          font-size: 22px;
          font-weight: 700;
          color: #071c36;
          margin-bottom: 10px;
        }
        .mycases-empty__sub {
          font-size: 14px;
          color: #071c36;
          opacity: 0.5;
          line-height: 1.6;
        }

        /* ── Error ── */
        .mycases-error {
          max-width: 420px;
          margin: 40px auto;
          text-align: center;
          background: #fff3f3;
          border: 1px solid #ffb3b3;
          border-radius: 16px;
          padding: 32px;
          animation: cardIn 0.4s ease both;
        }
        .mycases-error__icon { font-size: 40px; color: #e55; margin-bottom: 12px; display: block; }
        .mycases-error__text { font-size: 14px; color: #c00; font-weight: 500; }

        /* ── Bottom Nav ── */
        .mycases-nav {
          position: fixed;
          bottom: 0; left: 0;
          width: 100%;
          z-index: 50;
          display: flex;
          justify-content: space-around;
          align-items: center;
          padding: 12px 16px 24px;
          background: rgba(249,249,255,0.85);
          backdrop-filter: blur(20px);
          box-shadow: 0 -4px 20px rgba(7,28,54,0.06);
        }
        .mycases-nav a {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          text-decoration: none;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(7,28,54,0.45);
          transition: color 0.2s;
        }
        .mycases-nav a.active,
        .mycases-nav a:hover {
          color: #755b00;
        }
        .mycases-nav a .material-symbols-outlined {
          font-size: 22px;
        }
      `}</style>

      <div className="mycases-page">
        {/* ── Hero ── */}
        <header className="mycases-hero">
          <span className="mycases-eyebrow">⚖️ Legal Portal</span>
          <h1 className="mycases-heading">
            My <em>Cases</em>
          </h1>
          <p className="mycases-subtitle">
            Track the progress of your active legal matters, view documents, and stay up to date.
          </p>

          {/* Stats bar — only when loaded */}
          {!loading && !error && (
            <div className="mycases-stats" aria-label="Case summary statistics">
              <div className="mycases-stat">
                <span className="mycases-stat__num">{cases.length}</span>
                <span className="mycases-stat__label">Total Cases</span>
              </div>
              <div className="mycases-stat">
                <span className="mycases-stat__num">
                  {cases.filter((c) => c.status === 'open').length}
                </span>
                <span className="mycases-stat__label">Open</span>
              </div>
              <div className="mycases-stat">
                <span className="mycases-stat__num">
                  {cases.filter((c) => c.status === 'in-progress').length}
                </span>
                <span className="mycases-stat__label">In Progress</span>
              </div>
              <div className="mycases-stat">
                <span className="mycases-stat__num">
                  {cases.filter((c) => c.status === 'closed').length}
                </span>
                <span className="mycases-stat__label">Closed</span>
              </div>
            </div>
          )}
        </header>

        {/* ── Content ── */}
        {loading && (
          <div className="mycases-grid" aria-label="Loading cases…">
            {[1, 2, 3].map((n) => (
              <SkeletonCard key={n} />
            ))}
          </div>
        )}

        {error && !loading && (
          <div className="mycases-error" role="alert">
            <span className="material-symbols-outlined mycases-error__icon">error_outline</span>
            <p className="mycases-error__text">{error}</p>
          </div>
        )}

        {!loading && !error && cases.length === 0 && (
          <div className="mycases-empty">
            <span className="material-symbols-outlined mycases-empty__icon">folder_open</span>
            <h2 className="mycases-empty__title">No Cases Yet</h2>
            <p className="mycases-empty__sub">
              You don't have any active cases at the moment. Once a case is assigned to you, it will
              appear here.
            </p>
          </div>
        )}

        {!loading && !error && cases.length > 0 && (
          <main className="mycases-grid">
            {cases.map((c, i) => (
              <CaseCard key={c._id} caseItem={c} index={i} />
            ))}
          </main>
        )}
      </div>

      {/* ── Bottom Nav ── */}
      <nav className="mycases-nav" aria-label="Primary navigation">
        <a href="/client-profile" aria-label="Profile">
          <span className="material-symbols-outlined">person</span>
          Profile
        </a>
        <a href="/my-cases" className="active" aria-label="My Cases" aria-current="page">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            gavel
          </span>
          Cases
        </a>
        <a href="/schedule" aria-label="Appointments">
          <span className="material-symbols-outlined">event_available</span>
          Book
        </a>
        <a href="/blogs" aria-label="Blog">
          <span className="material-symbols-outlined">article</span>
          Blog
        </a>
      </nav>
    </>
  );
};

export default MyCases;
