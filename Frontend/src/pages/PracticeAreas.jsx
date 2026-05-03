import React from 'react';
import { Link } from 'react-router-dom';

const PRACTICE_AREAS = [
  {
    icon: 'policy',
    title: 'Criminal Law',
    description: 'Defending rights with uncompromising rigor in white-collar and high-profile criminal matters.',
    accent: '#755b00',
    accentBg: 'rgba(202, 167, 71, 0.08)',
    accentBorder: 'rgba(202, 167, 71, 0.2)',
  },
  {
    icon: 'balance',
    title: 'Civil Litigation',
    description: 'Expert advocacy in complex commercial disputes, corporate torts, and constitutional challenges.',
    accent: '#364764',
    accentBg: 'rgba(54, 71, 100, 0.06)',
    accentBorder: 'rgba(54, 71, 100, 0.15)',
  },
  {
    icon: 'business_center',
    title: 'Corporate Law',
    description: 'Full-spectrum advisory for mergers, bold acquisitions, and structured enterprise governance.',
    accent: '#755b00',
    accentBg: 'rgba(202, 167, 71, 0.08)',
    accentBorder: 'rgba(202, 167, 71, 0.2)',
  },
  {
    icon: 'family_restroom',
    title: 'Family Law',
    description: 'Compassionate representation protecting matrimonial assets, custody, and estate planning.',
    accent: '#2a5f4f',
    accentBg: 'rgba(42, 95, 79, 0.06)',
    accentBorder: 'rgba(42, 95, 79, 0.15)',
  },
  {
    icon: 'lightbulb',
    title: 'Intellectual Property',
    description: 'Securing innovation through robust patent, trademark, and trade secret protection globally.',
    accent: '#4a2f7a',
    accentBg: 'rgba(74, 47, 122, 0.06)',
    accentBorder: 'rgba(74, 47, 122, 0.15)',
  },
  {
    icon: 'apartment',
    title: 'Real Estate Law',
    description: 'Strategic guidance for commercial property development and high-value residential transfers.',
    accent: '#755b00',
    accentBg: 'rgba(202, 167, 71, 0.08)',
    accentBorder: 'rgba(202, 167, 71, 0.2)',
  },
];

const PracticeAreas = () => {
  return (
    <>
      <main className="min-h-screen pt-28 pb-20 px-6 sm:px-8" style={{ background: '#f9f9ff' }}>
        {/* Soft background accents */}
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          <div
            className="absolute -top-[15%] -right-[10%] w-[600px] h-[600px] rounded-full opacity-30"
            style={{ background: 'radial-gradient(circle, rgba(202,167,71,0.12) 0%, transparent 70%)', filter: 'blur(60px)' }}
          />
          <div
            className="absolute bottom-0 -left-[10%] w-[500px] h-[500px] rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, rgba(11,31,58,0.08) 0%, transparent 70%)', filter: 'blur(80px)' }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Hero Section */}
          <section className="mb-16 mt-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-8">
            <div className="max-w-2xl">
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
                style={{ background: 'rgba(202,167,71,0.12)', border: '1px solid rgba(202,167,71,0.3)' }}
              >
                <span className="material-symbols-outlined text-sm" style={{ color: '#755b00' }}>workspace_premium</span>
                <span className="font-label text-xs uppercase tracking-[0.2em] font-bold" style={{ color: '#755b00' }}>
                  Uncompromising Legal Excellence
                </span>
              </div>
              <h1 className="font-headline text-5xl sm:text-6xl font-bold leading-[1.05] tracking-tight mb-6" style={{ color: '#000615', letterSpacing: '-0.02em' }}>
                Our Practice<br />
                <span className="italic font-light" style={{ color: '#44474d' }}>Areas of Mastery</span>
              </h1>
              <p className="font-body text-sm sm:text-base leading-relaxed max-w-lg" style={{ color: '#44474d' }}>
                We deliver strategic legal counsel tailored specifically for high-stakes corporate litigation and deeply sophisticated business transactions.
              </p>
            </div>

            <div className="hidden lg:block text-right flex-shrink-0">
              <div className="flex flex-col items-end gap-2">
                <span className="font-label text-xs uppercase tracking-widest" style={{ color: '#75777e' }}>Global Representation</span>
                <div className="flex items-center gap-3">
                  <div className="h-px w-10" style={{ background: '#c4c6ce' }} />
                  <span className="font-headline text-sm italic" style={{ color: '#44474d' }}>
                    London · New York · Dubai
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Practice Areas Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {PRACTICE_AREAS.map((area, i) => (
              <div
                key={i}
                className="group relative rounded-2xl p-8 overflow-hidden cursor-pointer transition-all duration-400 hover:-translate-y-1"
                style={{
                  background: '#ffffff',
                  boxShadow: '0 2px 16px 0 rgba(7,28,54,0.05)',
                  border: '1px solid rgba(196,198,206,0.25)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.boxShadow = `0 12px 32px -8px rgba(7,28,54,0.1)`;
                  e.currentTarget.style.borderColor = 'rgba(196,198,206,0.5)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.boxShadow = '0 2px 16px 0 rgba(7,28,54,0.05)';
                  e.currentTarget.style.borderColor = 'rgba(196,198,206,0.25)';
                }}
              >
                {/* Subtle corner accent */}
                <div
                  className="absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: area.accentBg }}
                />
                <div className="relative z-10 flex flex-col h-full">
                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-400 group-hover:scale-110"
                    style={{ background: area.accentBg, border: `1px solid ${area.accentBorder}` }}
                  >
                    <span
                      className="material-symbols-outlined text-2xl"
                      style={{ color: area.accent }}
                    >
                      {area.icon}
                    </span>
                  </div>
                  <h2
                    className="font-headline text-xl font-semibold mb-3 transition-colors"
                    style={{ color: '#000615', letterSpacing: '-0.01em' }}
                  >
                    {area.title}
                  </h2>
                  <p className="font-body text-sm mb-8 leading-relaxed flex-grow" style={{ color: '#44474d' }}>
                    {area.description}
                  </p>
                  <Link
                    to="/select-lawyer"
                    className="flex items-center text-xs font-bold uppercase tracking-widest mt-auto transition-all duration-300"
                    style={{ color: area.accent }}
                  >
                    <span>Explore Counsel</span>
                    <span className="material-symbols-outlined text-sm ml-2 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Featured Quote */}
          <section className="mt-28 mb-12 text-center px-4 max-w-3xl mx-auto">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{ background: 'rgba(202,167,71,0.1)' }}
            >
              <span className="material-symbols-outlined text-2xl" style={{ color: '#755b00' }}>format_quote</span>
            </div>
            <blockquote
              className="font-headline text-3xl md:text-4xl italic font-light leading-tight mb-6"
              style={{ color: '#071c36', letterSpacing: '-0.02em' }}
            >
              "True justice isn't found in a courtroom. It is meticulously manufactured by{' '}
              <span style={{ color: '#755b00' }} className="font-medium not-italic">prepared brilliance</span>."
            </blockquote>
            <cite className="font-label text-xs uppercase tracking-[0.3em] font-bold" style={{ color: '#75777e' }}>
              — The Digital Jurist Manifesto
            </cite>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 px-8" style={{ background: '#f0f3ff', borderTop: '1px solid rgba(196,198,206,0.3)' }}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined" style={{ color: '#caa747', fontVariationSettings: "'FILL' 1" }}>gavel</span>
            <span className="font-headline text-2xl font-bold italic" style={{ color: '#000615' }}>Wakil</span>
          </div>
          <p className="font-body text-xs text-center" style={{ color: '#75777e' }}>
            Defining modern jurisprudence through strategic, unwavering, and exceptional counsel.
          </p>
          <div className="flex gap-6 font-label text-xs uppercase tracking-widest" style={{ color: '#44474d' }}>
            <a href="#" className="hover:opacity-60 transition-opacity">Terms</a>
            <a href="#" className="hover:opacity-60 transition-opacity">Privacy</a>
            <a href="#" className="hover:opacity-60 transition-opacity">Disclosure</a>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-6 flex justify-center" style={{ borderTop: '1px solid rgba(196,198,206,0.2)' }}>
          <p className="font-label text-xs opacity-50" style={{ color: '#071c36' }}>
            © 2024 Wakil Jurisprudence. All Rights Reserved Worldwide.
          </p>
        </div>
      </footer>

      {/* Mobile Bottom Nav */}
      <nav
        className="md:hidden fixed bottom-4 left-4 right-4 flex justify-between items-center z-50 px-6 py-3 rounded-2xl"
        style={{
          background: 'rgba(255,255,255,0.85)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          boxShadow: '0 8px 32px rgba(7,28,54,0.12)',
          border: '1px solid rgba(196,198,206,0.3)',
        }}
      >
        <Link to="/" className="flex flex-col items-center gap-1 group">
          <span className="material-symbols-outlined text-xl" style={{ color: '#75777e' }}>folder_special</span>
          <span className="font-label text-[0.5rem] uppercase tracking-widest" style={{ color: '#75777e' }}>Dossier</span>
        </Link>
        <Link to="/practice-areas" className="flex flex-col items-center gap-1">
          <span className="material-symbols-outlined text-xl" style={{ color: '#000615', fontVariationSettings: "'FILL' 1" }}>balance</span>
          <span className="font-label text-[0.5rem] uppercase tracking-widest font-bold" style={{ color: '#000615' }}>Practice</span>
        </Link>
        <Link to="/schedule" className="flex flex-col items-center gap-1 group">
          <span className="material-symbols-outlined text-xl" style={{ color: '#75777e' }}>event_note</span>
          <span className="font-label text-[0.5rem] uppercase tracking-widest" style={{ color: '#75777e' }}>Schedule</span>
        </Link>
        <Link to="/blogs" className="flex flex-col items-center gap-1 group">
          <span className="material-symbols-outlined text-xl" style={{ color: '#75777e' }}>menu_book</span>
          <span className="font-label text-[0.5rem] uppercase tracking-widest" style={{ color: '#75777e' }}>Lexicon</span>
        </Link>
      </nav>
      <div className="h-20 md:hidden" style={{ background: '#f9f9ff' }} />
    </>
  );
};

export default PracticeAreas;
