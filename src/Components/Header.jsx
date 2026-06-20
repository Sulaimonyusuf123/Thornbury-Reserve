import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const navLinks = [
  { label: 'Banking', to: '/banking' },
  { label: 'Research', to: '/research' },
  { label: 'About Us', to: '/about' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
]

export const Header = () => {
  const [activeLink, setActiveLink] = useState('Banking')
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header
      style={{
        width: '100%',
        backgroundColor: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '24px 48px',
        boxSizing: 'border-box',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        borderBottom: '1px solid #E5E5E5',
      }}
    >

      {/* ── LOGO ── */}
      <Link to="/" style={{ textDecoration: 'none' }}>
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 600,
            fontSize: '32px',
            color: '#00150E',
            margin: 0,
          }}
        >
          Thornbury Reserve
        </h1>
      </Link>

      {/* ── DESKTOP NAV ── */}
      <nav
        className="tb-desktop-nav"
        style={{ display: 'flex', alignItems: 'center', gap: '40px' }}
      >
        {navLinks.map((link) => (
          <Link
            key={link.label}
            to={link.to}
            onClick={() => setActiveLink(link.label)}
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 600,
              fontSize: '14px',
              color: '#00150E',
              textDecoration: 'none',
              paddingBottom: '6px',
              borderBottom: activeLink === link.label ? '2px solid #00150E' : '2px solid transparent',
            }}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* ── DESKTOP LOGIN BUTTON ── */}
      <Link
        to="/login"
        className="tb-desktop-login"
        style={{ backgroundColor: '#00150E', padding: '12px 28px', borderRadius: '6px', textDecoration: 'none', display: 'inline-block' }}
      >
        <span style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: '14px', color: '#FFFFFF' }}>
          Client Login
        </span>
      </Link>

      {/* ── MOBILE HAMBURGER ── */}
      <button
        className="tb-hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
        style={{
          display: 'none',
          flexDirection: 'column',
          gap: '5px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '4px',
        }}
      >
        <span style={{ display: 'block', width: '24px', height: '2px', backgroundColor: '#00150E', transition: 'all 0.2s' }} />
        <span style={{ display: 'block', width: '24px', height: '2px', backgroundColor: '#00150E', transition: 'all 0.2s' }} />
        <span style={{ display: 'block', width: '24px', height: '2px', backgroundColor: '#00150E', transition: 'all 0.2s' }} />
      </button>

      {/* ── MOBILE DROPDOWN ── */}
      {menuOpen && (
        <div
          className="tb-mobile-menu"
          style={{
            display: 'none',
            position: 'absolute',
            top: '100%',
            left: 0,
            width: '100%',
            backgroundColor: '#FFFFFF',
            borderTop: '1px solid #E5E5E5',
            borderBottom: '1px solid #E5E5E5',
            flexDirection: 'column',
            padding: '16px 24px',
            boxSizing: 'border-box',
            gap: '4px',
            zIndex: 999,
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => { setActiveLink(link.label); setMenuOpen(false) }}
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 600,
                fontSize: '15px',
                color: '#00150E',
                textDecoration: 'none',
                padding: '12px 0',
                borderBottom: '1px solid #F0F0F0',
                display: 'block',
                borderLeft: activeLink === link.label ? '3px solid #00150E' : '3px solid transparent',
                paddingLeft: '12px',
              }}
            >
              {link.label}
            </Link>
          ))}

          {/* Login button in mobile menu */}
          <Link
            to="/login"
            onClick={() => setMenuOpen(false)}
            style={{
              backgroundColor: '#00150E',
              padding: '14px 28px',
              borderRadius: '6px',
              textDecoration: 'none',
              display: 'block',
              textAlign: 'center',
              marginTop: '12px',
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 600,
              fontSize: '14px',
              color: '#FFFFFF',
            }}
          >
            Client Login
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .tb-desktop-nav {
            display: none !important;
          }
          .tb-desktop-login {
            display: none !important;
          }
          .tb-hamburger {
            display: flex !important;
          }
          .tb-mobile-menu {
            display: flex !important;
          }
          header {
            padding: 18px 24px !important;
          }
          header h1 {
            font-size: 22px !important;
          }
        }
      `}</style>

    </header>
  )
}

export default Header