import React from 'react'

const portfolios = [
  {
    title: 'Heritage Equities',
    description: 'Core global positions in\nenduring companies with strong\ngovernance and sustainable\ngrowth.',
    yieldLabel: 'TARGET YIELD',
    yieldValue: '8-10%',
  },
  {
    title: 'Sovereign Debt',
    description: 'High-grade fixed income\nfocusing on capital preservation\nand consistent, tax-efficient\ndistribution.',
    yieldLabel: 'TARGET YIELD',
    yieldValue: '4-5%',
  },
  {
    title: 'Private Real Assets',
    description: 'Direct investment in institutional-\ngrade infrastructure and premier\ncommercial real estate.',
    yieldLabel: 'TARGET IRR',
    yieldValue: '12-15%',
  },
]

export const Portfolios = () => {
  return (
    <section
      style={{
        backgroundColor: '#FDFBF7',
        width: '100%',
        boxSizing: 'border-box',
        padding: '80px 120px',
      }}
      className="portfolios-section"
    >
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '52px' }}>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 400,
            fontSize: '16px',
            color: '#B4975A',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            margin: '0 0 16px 0',
          }}
        >
          INVESTMENT VEHICLES
        </p>
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontSize: '40px',
            color: '#071A3D',
            margin: 0,
            lineHeight: 1.2,
          }}
        >
          Curated Capital Strategies
        </h2>
      </div>

      {/* Cards Grid */}
      <div
        className="portfolios-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          border: '1px solid #E5E1DA',
          borderRadius: '4px',
          overflow: 'hidden',
        }}
      >
        {portfolios.map((item, index) => (
          <div
            key={item.title}
            className="portfolio-card"
            style={{
              padding: '40px 36px',
              borderRight: index < portfolios.length - 1 ? '1px solid #E5E1DA' : 'none',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Card Title */}
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 400,
                fontSize: '16px',
                color: '#071A3D',
                margin: '0 0 20px 0',
              }}
            >
              {item.title}
            </p>

            {/* Card Description */}
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: '16px',
                color: '#071A3DB2',
                lineHeight: 1.7,
                margin: '0 0 32px 0',
                whiteSpace: 'pre-line',
              }}
            >
              {item.description}
            </p>

            {/* Divider */}
            <div
              style={{
                width: '100%',
                height: '1px',
                backgroundColor: '#E5E1DA',
                marginBottom: '24px',
              }}
            />

            {/* Yield Label */}
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: '11px',
                color: '#071A3D80',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                margin: '0 0 8px 0',
              }}
            >
              {item.yieldLabel}
            </p>

            {/* Yield Value */}
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: '24px',
                color: '#071A3D',
                margin: 0,
              }}
            >
              {item.yieldValue}
            </p>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .portfolios-section {
            padding: 48px 24px !important;
          }
          .portfolios-section h2 {
            font-size: 28px !important;
          }
          .portfolios-grid {
            grid-template-columns: 1fr !important;
          }
          .portfolio-card {
            border-right: none !important;
            border-bottom: 1px solid #E5E1DA !important;
            padding: 32px 24px !important;
          }
          .portfolio-card:last-child {
            border-bottom: none !important;
          }
        }
      `}</style>
    </section>
  )
}

export default Portfolios