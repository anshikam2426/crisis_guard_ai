import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/how-it-works', label: 'How It Works' },
    { path: '/about', label: 'About' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: 'all 0.3s ease',
        background: scrolled
          ? 'rgba(5, 11, 24, 0.92)'
          : 'rgba(5, 11, 24, 0.6)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: scrolled
          ? '1px solid rgba(6, 182, 212, 0.2)'
          : '1px solid rgba(255,255,255,0.05)',
        boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.4)' : 'none',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
          {/* Logo */}
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '32px', height: '32px',
              background: 'linear-gradient(135deg, var(--color-teal), var(--color-purple))',
              borderRadius: '8px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '16px',
              boxShadow: '0 0 15px rgba(20,184,166,0.3)',
            }}>
              🔍
            </div>
            <div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '18px',
                background: 'linear-gradient(135deg, var(--text-primary), var(--text-secondary))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: 1
              }}>
                CrisisguardAI
              </div>
              <div style={{ fontSize: '10px', color: '#475569', letterSpacing: '0.1em', lineHeight: 1.2 }}>
                EVIDENCE INTEGRITY
              </div>
            </div>
          </Link>

          {/* Desktop Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="hidden-mobile">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className="nav-link"
                style={{
                  color: isActive(link.path) ? 'var(--text-primary)' : 'var(--text-secondary)',
                  background: isActive(link.path) ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
                  textDecoration: 'none',
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} className="hidden-mobile">
            <Link to="/dashboard" style={{ textDecoration: 'none' }}>
              <button className="btn-ghost" style={{ fontSize: '13px', padding: '8px 16px' }}>
                Dashboard
              </button>
            </Link>
            <Link to="/" style={{ textDecoration: 'none' }}>
              <button className="btn-primary" style={{ fontSize: '13px', padding: '8px 18px' }}>
                Analyze Evidence
              </button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: '#94a3b8', fontSize: '22px', padding: '4px',
              display: 'none',
            }}
            className="show-mobile"
            aria-label="Toggle menu"
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            paddingBottom: '16px',
            paddingTop: '8px',
          }}>
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  display: 'block',
                  padding: '10px 12px',
                  color: isActive(link.path) ? '#06b6d4' : '#94a3b8',
                  textDecoration: 'none',
                  borderRadius: '8px',
                  fontSize: '15px',
                  margin: '2px 0',
                }}
              >
                {link.label}
              </Link>
            ))}
            <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
              <Link to="/" style={{ flex: 1, textDecoration: 'none' }}>
                <button className="btn-primary" style={{ width: '100%', fontSize: '14px' }}>
                  Analyze Evidence
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;