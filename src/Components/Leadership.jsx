import React from 'react'
import expertiseImg from '../Components/Images/leader.png'

export const Leadership = () => {
  return (
    <section
      className="leadership-section"
      style={{
        backgroundColor: '#071A3D',
        width: '100%',
        boxSizing: 'border-box',
        padding: '80px 120px',
      }}
    >
      <div
        className="leadership-inner"
        style={{
          display: 'flex',
          gap: '80px',
          alignItems: 'flex-start',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >

        {/* Left — Image */}
        <div className="leadership-image-col" style={{ flex: '0 0 460px', position: 'relative' }}>
          <img
            src={expertiseImg}
            alt="Senior Managing Partner"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              objectFit: 'cover',
            }}
          />
        </div>

        {/* Right — Text content */}
        <div className="leadership-text-col" style={{ flex: 1, paddingTop: '8px' }}>

          {/* Eyebrow */}
          <p
  className="leadership-eyebrow"
  style={{
    fontFamily: "'Inter', sans-serif",
    fontWeight: 400,
    fontSize: '16px',
    color: '#B4975A',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    margin: '0 0 20px 0',
  }}
>
  DECADES OF EXPERTISE
</p>

          {/* Heading */}
          <h2
            className="leadership-heading"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontSize: '40px',
              color: '#FFFFFF',
              lineHeight: 1.2,
              margin: '0 0 32px 0',
            }}
          >
            The Wisdom of<br />
            Experience
          </h2>

          {/* Body text */}
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '16px',
              color: '#FFFFFFB2',
              lineHeight: 1.75,
              margin: '0 0 20px 0',
            }}
          >
            Our partners bring an average of 30 years of experience from
            the world's leading financial capitals. We have guided our
            clients through every major market cycle since our inception.
          </p>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '16px',
              color: '#FFFFFFB2',
              lineHeight: 1.75,
              margin: '0 0 40px 0',
            }}
          >
            We remain a private, partner-owned firm, ensuring our
            interests are forever aligned with the long-term success of the
            families we serve.
          </p>

          {/* Divider */}
          <div
            style={{
              width: '100%',
              height: '1px',
              backgroundColor: '#FFFFFF1A',
              marginBottom: '36px',
            }}
          />

          {/* Stats row */}
          <div className="leadership-stats" style={{ display: 'flex', gap: '80px' }}>

            {/* Stat 1 */}
            <div>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: '36px',
                  color: '#B4975A',
                  margin: '0 0 8px 0',
                  lineHeight: 1,
                }}
              >
                $45B+
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: '11px',
                  color: '#FFFFFF80',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  margin: 0,
                }}
              >
                CAPITAL UNDER STEWARDSHIP
              </p>
            </div>

            {/* Stat 2 */}
            <div>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: '36px',
                  color: '#B4975A',
                  margin: '0 0 8px 0',
                  lineHeight: 1,
                }}
              >
                120
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 600,
                  fontSize: '11px',
                  color: '#FFFFFF80',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  margin: 0,
                }}
              >
                COMBINED YEARS OF INSIGHT
              </p>
            </div>

          </div>
        </div>

      </div>

      <style>{`
      @media (max-width: 768px) {
  .leadership-section {
    padding: 48px 24px !important;
  }
  .leadership-inner {
    flex-direction: column !important;
    gap: 36px !important;
  }
  .leadership-image-col {
    flex: unset !important;
    width: 100% !important;
  }
  .leadership-text-col {
    padding-top: 0 !important;
  }
  .leadership-heading {
    font-size: 28px !important;
  }
  .leadership-stats {
    gap: 40px !important;
  }
  .leadership-eyebrow,
  .leadership-heading {
    text-align: center !important;
  }
}
      `}</style>
    </section>
  )
}

export default Leadership