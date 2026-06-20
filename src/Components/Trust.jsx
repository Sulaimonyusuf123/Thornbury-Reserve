import React from 'react'

const stats = [
  { value: '$2.5B+', label: 'ASSETS MANAGED' },
  { value: '25+', label: 'BANKING EXCELLENCE' },
  { value: '40+', label: 'GLOBAL MARKETS' },
  { value: '95%', label: 'CLIENT TRUST SCORE' },
]

export const Trust = () => {
  return (
    <section
      style={{
        width: '100%',
        backgroundColor: '#FAF6F0',
        padding: '60px 48px',
        boxSizing: 'border-box',
      }}
    >
      <div
        className="trust-grid"
        style={{
          display: 'flex',
          alignItems: 'flex-start',
        }}
      >
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className="trust-item"
            style={{
              display: 'flex',
              flexDirection: 'column',
              padding: '0 40px',
              borderLeft: '1px solid #00150E33',
              flex: 1,
            }}
          >
            <h3
              className="trust-value"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 400,
                fontSize: '48px',
                color: '#00150E',
                margin: '0 0 8px 0',
                lineHeight: 1,
              }}
            >
              {stat.value}
            </h3>
            <p
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 400,
                fontSize: '16px',
                color: '#414845',
                margin: 0,
                letterSpacing: '0.03em',
              }}
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .trust-grid {
            flex-wrap: wrap !important;
          }
          .trust-item {
            flex: 0 0 50% !important;
            padding: 20px 24px !important;
            border-left: 1px solid #00150E33 !important;
            border-bottom: 1px solid #00150E33 !important;
            box-sizing: border-box !important;
          }
          .trust-value {
            font-size: 36px !important;
          }
        }

        @media (max-width: 480px) {
          .trust-item {
            flex: 0 0 100% !important;
            border-left: none !important;
            border-top: 1px solid #00150E33 !important;
            border-bottom: none !important;
            padding: 20px 0 !important;
          }
          .trust-value {
            font-size: 32px !important;
          }
        }
      `}</style>
    </section>
  )
}

export default Trust