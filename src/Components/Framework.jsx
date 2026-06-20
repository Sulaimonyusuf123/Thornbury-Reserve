import React from 'react'
import stra1 from '../Components/Images/stra1.png'
import stra2 from '../Components/Images/stra2.png'
import stra3 from '../Components/Images/stra3.png'
import stra4 from '../Components/Images/stra4.png'

const cards = [
  {
    icon: stra1,
    title: 'Wealth Management',
    description: 'Comprehensive private banking services tailored to preserve multi-generational wealth through meticulous planning and allocation.',
  },
  {
    icon: stra2,
    title: 'Global Banking',
    description: 'Direct access to international banking and credit facilities, managed with a focus on risk-adjusted liquidity management.',
  },
  {
    icon: stra3,
    title: 'Capital Preservation',
    description: 'Conservative defensive banking strategies utilizing secure instruments to protect purchasing power in turbulent cycles.',
  },
]

export const Framework = () => {
  return (
    <section
      className="fw-section"
      style={{
        width: '100%',
        backgroundColor: '#F0EEE8',
        padding: '80px 48px',
        boxSizing: 'border-box',
      }}
    >

      {/* ── HEADER ── */}
      <div style={{ textAlign: 'center', marginBottom: '56px' }}>
        <p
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
          Strategic Framework
        </p>

        <h2
          className="fw-heading"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 400,
            fontSize: '32px',
            color: '#00150E',
            margin: '0 0 20px 0',
          }}
        >
          Bespoke Banking Solutions
        </h2>

        <div style={{ width: '40px', height: '2px', backgroundColor: '#C6A15B', margin: '0 auto' }} />
      </div>

      {/* ── CARDS ── */}
      <div
        className="fw-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '24px',
        }}
      >
        {cards.map((card) => (
          <div
            key={card.title}
            style={{
              backgroundColor: '#FCF9F3',
              border: '1px solid #C1C8C4',
              borderRadius: '4px',
              padding: '32px',
              boxSizing: 'border-box',
            }}
          >
            <img
              src={card.icon}
              alt={card.title}
              style={{ width: '32px', height: '32px', objectFit: 'contain', marginBottom: '24px' }}
            />
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 400,
                fontSize: '20px',
                color: '#00150E',
                margin: '0 0 16px 0',
              }}
            >
              {card.title}
            </h3>
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 400,
                fontSize: '15px',
                color: '#414845',
                lineHeight: 1.7,
                margin: '0 0 24px 0',
              }}
            >
              {card.description}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <span
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 400,
                  fontSize: '16px',
                  color: '#00150E',
                }}
              >
                Learn More
              </span>
              <img src={stra4} alt="arrow" style={{ width: '16px', height: '16px', objectFit: 'contain' }} />
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .fw-section {
            padding: 60px 24px !important;
          }
          .fw-heading {
            font-size: 26px !important;
          }
          .fw-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

    </section>
  )
}

export default Framework