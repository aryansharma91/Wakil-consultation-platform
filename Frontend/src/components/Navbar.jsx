import React, { useState, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// ─── Navigation Groups ────────────────────────────────────────────────
const NAV_GROUPS = [
  {
    label: 'Firm',
    icon: 'account_balance',
    items: [
      { label: 'Practice Areas', path: '/practice-areas', icon: 'balance', desc: 'Explore our areas of legal mastery' },
      { label: 'Our Lawyers', path: '/lawyers', icon: 'gavel', desc: 'Meet our distinguished counsel' },
      { label: 'About Wakil', path: '/about', icon: 'info', desc: 'Our history, values & mission' },
    ],
  },
  {
    label: 'Client',
    icon: 'person',
    items: [
      { label: 'Dashboard', path: '/client-profile', icon: 'dashboard', desc: 'Your cases & personal dossier' },
      { label: 'Case Details', path: '/case-details', icon: 'folder_open', desc: 'Review active case files' },
      { label: 'Legal Insights', path: '/blogs', icon: 'menu_book', desc: 'Articles from our senior partners' },
    ],
  },
  {
    label: 'Booking',
    icon: 'event_available',
    items: [
      { label: 'Select Counsel', path: '/select-lawyer', icon: 'manage_accounts', desc: 'Choose your legal representative' },
      { label: 'Schedule Session', path: '/schedule', icon: 'event_note', desc: 'Pick a date & time' },
      { label: 'Booking Receipt', path: '/booking-confirmed', icon: 'task_alt', desc: 'View your confirmed booking' },
    ],
  },
  {
    label: 'Contact',
    icon: 'mail',
    items: [
      { label: 'Get in Touch', path: '/contact', icon: 'mail', desc: 'Send us a message directly' },
      { label: 'Find Our Office', path: '/contact-map', icon: 'location_on', desc: 'View location on map' },
    ],
  },
  {
    label: 'Admin',
    icon: 'admin_panel_settings',
    items: [
      { label: 'Admin Hub', path: '/admin/dashboard', icon: 'admin_panel_settings', desc: 'Firm-wide management overview' },
      { label: 'Lawyer CMS', path: '/admin/lawyers', icon: 'badge', desc: 'Manage lawyer profiles & access' },
    ],
  },
];

// ─── Dropdown Panel ───────────────────────────────────────────────────
const DropdownPanel = ({ group, isOpen, location }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 'calc(100% + 8px)',
        left: '50%',
        minWidth: '280px',
        background: 'rgba(255, 255, 255, 0.96)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderRadius: '16px',
        border: '1px solid rgba(196, 198, 206, 0.35)',
        boxShadow: '0 20px 48px -8px rgba(7, 28, 54, 0.14), 0 4px 16px -4px rgba(7,28,54,0.06)',
        padding: '8px',
        opacity: isOpen ? 1 : 0,
        visibility: isOpen ? 'visible' : 'hidden',
        transform: isOpen
          ? 'translateX(-50%) translateY(0)'
          : 'translateX(-50%) translateY(-6px)',
        transition: 'opacity 0.18s ease, transform 0.18s ease, visibility 0.18s',
        zIndex: 200,
        pointerEvents: isOpen ? 'all' : 'none',
      }}
    >
      {/* Group Label */}
      <div style={{ padding: '8px 12px 6px', borderBottom: '1px solid rgba(196,198,206,0.2)', marginBottom: '4px' }}>
        <span style={{ fontSize: '0.6rem', fontFamily: 'Inter,sans-serif', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: '#75777e' }}>
          {group.label}
        </span>
      </div>

      {/* Items */}
      {group.items.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px 12px',
              borderRadius: '10px',
              textDecoration: 'none',
              background: isActive ? 'rgba(202,167,71,0.1)' : 'transparent',
              transition: 'background 0.15s',
            }}
            onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'rgba(7,28,54,0.04)'; }}
            onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
          >
            {/* Icon bubble */}
            <div style={{
              width: '34px', height: '34px', borderRadius: '9px', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: isActive ? 'rgba(202,167,71,0.18)' : 'rgba(7,28,54,0.05)',
            }}>
              <span
                className="material-symbols-outlined"
                style={{ fontSize: '18px', color: isActive ? '#755b00' : '#364764' }}
              >
                {item.icon}
              </span>
            </div>

            {/* Text */}
            <div style={{ minWidth: 0 }}>
              <div style={{
                fontSize: '0.8125rem', fontFamily: 'Inter,sans-serif', fontWeight: 600,
                color: isActive ? '#755b00' : '#071c36', lineHeight: 1.3,
              }}>
                {item.label}
              </div>
              <div style={{
                fontSize: '0.6875rem', fontFamily: 'Inter,sans-serif', color: '#75777e',
                lineHeight: 1.4, marginTop: '1px',
              }}>
                {item.desc}
              </div>
            </div>

            {/* Active dot */}
            {isActive && (
              <div style={{ marginLeft: 'auto', width: '6px', height: '6px', borderRadius: '50%', background: '#caa747', flexShrink: 0 }} />
            )}
          </Link>
        );
      })}
    </div>
  );
};

// ─── NavGroup Button ──────────────────────────────────────────────────
const NavGroupButton = ({ group, location }) => {
  const [open, setOpen] = useState(false);
  const timerRef = useRef(null);

  const isGroupActive = group.items.some(item => item.path === location.pathname);

  const handleMouseEnter = () => {
    clearTimeout(timerRef.current);
    setOpen(true);
  };

  const handleMouseLeave = () => {
    timerRef.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <div
      style={{ position: 'relative' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        style={{
          display: 'flex', alignItems: 'center', gap: '5px',
          padding: '6px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer',
          background: isGroupActive ? 'rgba(202,167,71,0.12)' : 'transparent',
          color: isGroupActive ? '#755b00' : '#44474d',
          fontFamily: 'Inter,sans-serif', fontSize: '0.8rem', fontWeight: 600,
          letterSpacing: '0.01em',
          transition: 'background 0.15s, color 0.15s',
        }}
        onMouseEnter={e => { if (!isGroupActive) e.currentTarget.style.background = 'rgba(7,28,54,0.05)'; }}
        onMouseLeave={e => { if (!isGroupActive) e.currentTarget.style.background = 'transparent'; }}
      >
        <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
          {group.icon}
        </span>
        <span>{group.label}</span>
        <span
          className="material-symbols-outlined"
          style={{
            fontSize: '14px',
            transition: 'transform 0.18s',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        >
          expand_more
        </span>
      </button>

      <DropdownPanel group={group} isOpen={open} location={location} />
    </div>
  );
};

// ─── Main Navbar ──────────────────────────────────────────────────────
const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (['/login', '/signup'].includes(location.pathname)) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header
      className="fixed top-0 w-full z-[100]"
      style={{
        background: 'rgba(249, 249, 255, 0.82)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(196, 198, 206, 0.3)',
        boxShadow: '0 2px 20px 0 rgba(7, 28, 54, 0.05)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 24px', maxWidth: '1400px', margin: '0 auto' }}>

        {/* ── Logo ── */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', flexShrink: 0 }}>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: '24px', color: '#caa747', fontVariationSettings: "'FILL' 1" }}
          >
            gavel
          </span>
          <span style={{ fontFamily: 'Newsreader,serif', fontSize: '1.4rem', fontWeight: 700, fontStyle: 'italic', color: '#000615', letterSpacing: '-0.02em' }}>
            Wakil
          </span>
        </Link>

        {/* ── Center Nav Groups ── */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
          {NAV_GROUPS.map((group) => (
            <NavGroupButton key={group.label} group={group} location={location} />
          ))}
        </nav>

        {/* ── Right Side Auth ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
          {isAuthenticated ? (
            <>
              <Link
                to="/client-profile"
                style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  fontSize: '0.75rem', fontFamily: 'Inter,sans-serif', fontWeight: 600,
                  color: '#071c36', textDecoration: 'none', letterSpacing: '0.05em',
                  textTransform: 'uppercase', opacity: 1, transition: 'opacity 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.6'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>person</span>
                <span>Profile</span>
              </Link>

              <button
                onClick={handleLogout}
                style={{
                  fontSize: '0.75rem', fontFamily: 'Inter,sans-serif', fontWeight: 600,
                  color: '#ba1a1a', border: 'none', background: 'none', cursor: 'pointer',
                  letterSpacing: '0.05em', textTransform: 'uppercase', transition: 'opacity 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.6'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              {/* Sign In — ghost style */}
              <Link
                to="/login"
                style={{
                  display: 'flex', alignItems: 'center', gap: '5px',
                  fontSize: '0.75rem', fontFamily: 'Inter,sans-serif', fontWeight: 600,
                  color: '#071c36', textDecoration: 'none', letterSpacing: '0.05em',
                  textTransform: 'uppercase', transition: 'opacity 0.15s',
                  padding: '7px 14px', borderRadius: '8px',
                  border: '1px solid rgba(196,198,206,0.6)',
                  background: 'transparent',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(7,28,54,0.04)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '15px' }}>login</span>
                <span>Sign In</span>
              </Link>

              {/* Register — filled gold style */}
              <Link
                to="/signup"
                style={{
                  display: 'flex', alignItems: 'center', gap: '5px',
                  fontSize: '0.75rem', fontFamily: 'Inter,sans-serif', fontWeight: 700,
                  color: '#ffffff', textDecoration: 'none', letterSpacing: '0.05em',
                  textTransform: 'uppercase', padding: '7px 14px', borderRadius: '8px',
                  background: 'linear-gradient(135deg, #755b00 0%, #caa747 100%)',
                  boxShadow: '0 2px 8px rgba(117,91,0,0.25)',
                  transition: 'transform 0.15s, box-shadow 0.15s',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.03)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(117,91,0,0.35)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(117,91,0,0.25)'; }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '15px' }}>person_add</span>
                <span>Register</span>
              </Link>
            </>
          )}

          {/* Book Counsel — only shown to authenticated users */}
          {isAuthenticated && (
            <Link
              to="/select-lawyer"
              className="premium-gradient"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '7px',
                color: '#ffffff', fontSize: '0.72rem', fontFamily: 'Inter,sans-serif',
                fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase',
                padding: '9px 18px', borderRadius: '9px', textDecoration: 'none',
                transition: 'transform 0.15s, box-shadow 0.15s',
                boxShadow: '0 2px 12px rgba(0,6,21,0.25)',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.03)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,6,21,0.35)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,6,21,0.25)'; }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>event_available</span>
              Book Counsel
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
