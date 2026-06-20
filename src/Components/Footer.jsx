import React from 'react'
import { Link } from 'react-router-dom'

const css = `
/* ============ TABLET ============ */
@media (max-width: 900px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr !important;
    gap: 32px !important;
  }
  .footer-wrapper {
    padding: 60px 24px 32px !important;
  }
}

/* ============ MOBILE ============ */
@media (max-width: 480px) {
  .footer-wrapper {
    padding: 48px 16px 24px !important;
  }

  .footer-grid {
    grid-template-columns: 1fr !important;
    gap: 32px !important;
    text-align: center !important;
  }

  .footer-brand-desc {
    max-width: 100% !important;
    margin: 0 auto !important;
  }

  .footer-col-links {
    align-items: center !important;
  }

  .footer-bottom {
    flex-direction: column !important;
    align-items: center !important;
    text-align: center !important;
    gap: 20px !important;
  }

  .footer-copyright {
    max-width: 100% !important;
    text-align: center !important;
  }

  .footer-legal-links {
    justify-content: center !important;
    max-width: 100% !important;
    gap: 16px !important;
  }
}
`

const footerColumns = [
  {
    heading: 'BANKING',
    links: ['Wealth Portfolios', 'Fixed Income', 'Alternative Assets'],
  },
  {
    heading: 'COMPANY',
    links: ['Our Story', 'Leadership', 'Offices'],
  },
  {
    heading: 'CLIENT SERVICES',
    links: ['Investor Login', 'Reporting', 'Contact'],
  },
]

const legalLinks = [
  'Privacy Policy',
  'Terms of Service',
  'Risk Disclosures',
  'Regulatory Filings',
  'Cookie Policy',
]

export const Footer = () => {
  return (
    <>
      <style>{css}</style>

      <footer
        style={{
          width: '100%',
          backgroundColor: '#00150E',
          boxSizing: 'border-box',
        }}
      >
        <div
          className="footer-wrapper"
          style={{
            padding: '80px 48px 32px',
            boxSizing: 'border-box',
          }}
        >

          {/* ── TOP GRID ── */}
          <div
            className="footer-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.3fr 1fr 1fr 1fr',
              gap: '40px',
              marginBottom: '64px',
            }}
          >

            {/* Column 1 - Brand */}
            <div>
              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 600,
                  fontSize: '24px',
                  color: '#FFFFFF',
                  margin: '0 0 16px 0',
                }}
              >
                Thornbury Reserve
              </h2>
              <p
                className="footer-brand-desc"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 400,
                  fontSize: '15px',
                  color: '#FFFFFF99',
                  lineHeight: 1.7,
                  margin: 0,
                  maxWidth: '260px',
                }}
              >
                Private institutional banking for the global ultra-high-net-worth segment.
              </p>
            </div>

            {/* Columns 2-4 - Links */}
            {footerColumns.map((col) => (
              <div key={col.heading}>
                <h3
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 600,
                    fontSize: '14px',
                    color: '#C6A15B',
                    letterSpacing: '0.1em',
                    margin: '0 0 24px 0',
                    textTransform: 'uppercase',
                  }}
                >
                  {col.heading}
                </h3>
                <div
                  className="footer-col-links"
                  style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
                >
                  {col.links.map((link) => (
                    <Link
                      key={link}
                      to="/"
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 400,
                        fontSize: '15px',
                        color: '#FFFFFFCC',
                        textDecoration: 'none',
                      }}
                    >
                      {link}
                    </Link>
                  ))}
                </div>
              </div>
            ))}

          </div>

          {/* ── DIVIDER ── */}
          <div
            style={{
              height: '1px',
              backgroundColor: '#FFFFFF1A',
              marginBottom: '24px',
            }}
          />

          {/* ── BOTTOM BAR ── */}
          <div
            className="footer-bottom"
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px',
            }}
          >

            {/* Copyright */}
            <p
              className="footer-copyright"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 400,
                fontSize: '13px',
                color: '#FFFFFF80',
                margin: 0,
                lineHeight: 1.6,
                maxWidth: '500px',
              }}
            >
              © 2024 Thornbury Reserve Banking & Wealth Management. All rights reserved. Member
              FINRA/SIPC.
            </p>

            {/* Legal Links */}
            <div
              className="footer-legal-links"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '24px',
                justifyContent: 'flex-end',
                maxWidth: '500px',
              }}
            >
              {legalLinks.map((item) => (
                <Link
                  key={item}
                  to="/"
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 400,
                    fontSize: '13px',
                    color: '#FFFFFF80',
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item}
                </Link>
              ))}
            </div>

          </div>

        </div>
      </footer>
    </>
  )
}