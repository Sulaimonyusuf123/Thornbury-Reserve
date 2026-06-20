import React from 'react'
import center2Img from '../Components/Images/center3.png'

const css = `
/* ============ TABLET ============ */
@media (max-width: 900px) {
  .about-wrapper {
    padding: 60px 32px !important;
  }
  .about-grid {
    grid-template-columns: 1fr !important;
    gap: 100px !important;
  }
  .about-right {
    padding-left: 0 !important;
  }
}

/* ============ MOBILE ============ */
@media (max-width: 480px) {
  .about-wrapper {
    padding: 48px 20px !important;
  }

  .about-grid {
    gap: 80px !important;
  }

  .about-quote-card {
    position: relative !important;
    bottom: unset !important;
    right: unset !important;
    margin-top: -40px !important;
    margin-left: auto !important;
    margin-right: 0 !important;
    max-width: 100% !important;
  }

  .about-right {
    padding-top: 0 !important;
  }

  .about-eyebrow {
    font-size: 14px !important;
  }

  .about-heading {
    font-size: 20px !important;
  }

  .about-paragraph {
    font-size: 15px !important;
  }

  .about-stats {
    gap: 40px !important;
  }

  .about-stat-number {
    font-size: 24px !important;
  }
}
`

export const About = () => {
  return (
    <>
      <style>{css}</style>

      <section
        className="about-wrapper"
        style={{
          width: '100%',
          backgroundColor: '#FCF9F3',
          padding: '80px 48px',
          boxSizing: 'border-box',
        }}
      >
        <div
          className="about-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 1fr',
            gap: '60px',
            alignItems: 'start',
          }}
        >

          {/* LEFT - Image with Quote Card */}
          <div
            style={{
              position: 'relative',
              width: '100%',
            }}
          >
            <img
              src={center2Img}
              alt="Thornbury Reserve Team"
              style={{
                width: '100%',
                height: 'auto',
                objectFit: 'cover',
                display: 'block',
              }}
            />

            {/* Quote Card - overlapping bottom right */}
            <div
              className="about-quote-card"
              style={{
                position: 'absolute',
                bottom: '-60px',
                right: '-60px',
                backgroundColor: '#0B2B22',
                padding: '32px',
                maxWidth: '280px',
                boxSizing: 'border-box',
              }}
            >
              <p
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 400,
                  fontSize: '18px',
                  color: '#C6A15B',
                  margin: '0 0 16px 0',
                }}
              >
                Since 1998
              </p>
              <p
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 400,
                  fontStyle: 'italic',
                  fontSize: '17px',
                  color: '#FFFFFF',
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                "Banking is not just about transactions, it's about preservation for those who follow."
              </p>
            </div>
          </div>

          {/* RIGHT - Text Content */}
          <div className="about-right" style={{ paddingTop: '8px', paddingLeft: '20px' }}>

            {/* Eyebrow */}
            <p
              className="about-eyebrow"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 400,
                fontSize: '16px',
                color: '#C6A15B',
                letterSpacing: '0.15em',
                margin: '0 0 16px 0',
                textTransform: 'uppercase',
              }}
            >
              Our Heritage
            </p>

            {/* Heading */}
            <h2
              className="about-heading"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 400,
                fontSize: '24px',
                color: '#00150E',
                margin: '0 0 28px 0',
              }}
            >
              Guided by Intelligence, Anchored by Banking Excellence
            </h2>

            {/* Paragraph 1 */}
            <p
              className="about-paragraph"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 400,
                fontSize: '16px',
                color: '#414845',
                lineHeight: 1.7,
                margin: '0 0 20px 0',
              }}
            >
              Thornbury Reserve combines rigorous research, decades of
              experience, and disciplined banking strategies to serve as the
              steward of our clients' financial futures.
            </p>

            {/* Paragraph 2 */}
            <p
              className="about-paragraph"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 400,
                fontSize: '16px',
                color: '#414845',
                lineHeight: 1.7,
                margin: '0 0 20px 0',
              }}
            >
              Founded on the principles of transparency and intellectual rigor,
              we have navigated multiple market cycles with a consistent focus
              on wealth preservation and risk-adjusted growth.
            </p>

            {/* Paragraph 3 */}
            <p
              className="about-paragraph"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 400,
                fontSize: '16px',
                color: '#414845',
                lineHeight: 1.7,
                margin: '0 0 40px 0',
              }}
            >
              Our team of seasoned bankers and wealth managers operates
              with a singular focus: identifying the invisible opportunities that
              others overlook while managing the risks that others ignore.
            </p>

            {/* Divider */}
            <div
              style={{
                height: '1px',
                backgroundColor: '#C1C8C4',
                marginBottom: '32px',
              }}
            />

            {/* Stats Row */}
            <div
              className="about-stats"
              style={{
                display: 'flex',
                gap: '60px',
              }}
            >
              {/* Stat 1 */}
              <div>
                <p
                  className="about-stat-number"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 400,
                    fontSize: '28px',
                    color: '#00150E',
                    margin: '0 0 6px 0',
                  }}
                >
                  85+
                </p>
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 400,
                    fontSize: '13px',
                    color: '#414845',
                    letterSpacing: '0.05em',
                    margin: 0,
                    textTransform: 'uppercase',
                  }}
                >
                  Wealth Officers
                </p>
              </div>

              {/* Stat 2 */}
              <div>
                <p
                  className="about-stat-number"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 400,
                    fontSize: '28px',
                    color: '#00150E',
                    margin: '0 0 6px 0',
                  }}
                >
                  12
                </p>
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 400,
                    fontSize: '13px',
                    color: '#414845',
                    letterSpacing: '0.05em',
                    margin: 0,
                    textTransform: 'uppercase',
                  }}
                >
                  Global Offices
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}