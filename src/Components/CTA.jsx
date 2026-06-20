import React from 'react'
import { Link } from 'react-router-dom'
import decoImg from '../Components/Images/deco.png'

const css = `
/* ============ TABLET ============ */
@media (max-width: 900px) {
  .cta-wrapper {
    padding: 80px 32px !important;
  }
  .cta-heading {
    font-size: 24px !important;
  }
}

/* ============ MOBILE ============ */
@media (max-width: 480px) {
  .cta-wrapper {
    padding: 60px 20px !important;
  }

  .cta-heading {
    font-size: 22px !important;
    line-height: 1.4 !important;
  }

  .cta-subtext {
    font-size: 14px !important;
  }

  .cta-buttons {
    flex-direction: column !important;
    width: 100% !important;
    gap: 12px !important;
  }

  .cta-buttons a {
    width: 100% !important;
    text-align: center !important;
    box-sizing: border-box !important;
  }

  .cta-deco-img {
    opacity: 0.3 !important;
  }
}
`

export const FinalCTA = () => {
  return (
    <>
      <style>{css}</style>

      <section
        style={{
          position: 'relative',
          width: '100%',
          backgroundColor: '#0B2B22',
          boxSizing: 'border-box',
          overflow: 'hidden',
        }}
      >

        {/* Decorative Image - Right side */}
        <img
          className="cta-deco-img"
          src={decoImg}
          alt="decoration"
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            height: '100%',
            width: 'auto',
            objectFit: 'cover',
            zIndex: 0,
          }}
        />

        {/* Content */}
        <div
          className="cta-wrapper"
          style={{
            position: 'relative',
            zIndex: 1,
            padding: '100px 48px',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              textAlign: 'center',
              maxWidth: '700px',
              margin: '0 auto',
            }}
          >

            {/* Heading */}
            <h2
              className="cta-heading"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 400,
                fontSize: '28px',
                color: '#FFFFFF',
                margin: '0 0 24px 0',
                lineHeight: 1.3,
              }}
            >
              Secure Your Financial Future With Strategic Banking & Wealth Management
            </h2>

            {/* Subtext */}
            <p
              className="cta-subtext"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 400,
                fontSize: '16px',
                color: '#749487',
                lineHeight: 1.7,
                margin: '0 0 40px 0',
              }}
            >
              Connect with our private banking advisory team to discuss a bespoke wealth
              framework tailored to your objectives.
            </p>

            {/* Buttons */}
            <div
              className="cta-buttons"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px',
              }}
            >

              {/* Become a Banking Client */}
              <Link
                to="/become-client"
                style={{
                  backgroundColor: '#C6A15B',
                  padding: '16px 32px',
                  borderRadius: '4px',
                  textDecoration: 'none',
                  display: 'inline-block',
                }}
              >
                <span
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 600,
                    fontSize: '14px',
                    color: '#00150E',
                  }}
                >
                  Become a Banking Client
                </span>
              </Link>

              {/* Request a Prospectus */}
              <Link
                to="/prospectus"
                style={{
                  backgroundColor: 'transparent',
                  border: '1px solid #FFFFFF4D',
                  padding: '16px 32px',
                  borderRadius: '4px',
                  textDecoration: 'none',
                  display: 'inline-block',
                }}
              >
                <span
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 600,
                    fontSize: '14px',
                    color: '#FFFFFF',
                  }}
                >
                  Request a Prospectus
                </span>
              </Link>

            </div>

          </div>
        </div>

      </section>
    </>
  )
}