import React from 'react'

const philosophyItems = [
  {
    number: '01',
    title: 'LEGACY PLANNING',
    description:
      'Protecting the fruits of your labor for the next generation with jurisdictional expertise and tax sensitivity.',
  },
  {
    number: '02',
    title: 'RISK STEWARDSHIP',
    description:
      'Our priority is capital preservation. We navigate volatility with institutional-grade discipline and foresight.',
  },
  {
    number: '03',
    title: 'GLOBAL INSIGHT',
    description:
      'Access to exclusive private markets and alternative assets filtered through a lens of long-term value.',
  },
  {
    number: '04',
    title: 'DIRECT ACCESS',
    description:
      'Unfettered communication with senior partners who understand the unique complexities of your portfolio.',
  },
]

export const Philosophy = () => {
  return (
    <section
      style={{
        backgroundColor: '#E5E1DA',
        width: '100%',
        boxSizing: 'border-box',
        padding: '64px 120px',
      }}
      className="philosophy-section"
    >
      <div
        className="philosophy-inner"
        style={{
          display: 'flex',
          gap: '80px',
          alignItems: 'flex-start',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >

        {/* Left Column */}
        <div className="philosophy-left" style={{ flex: '0 0 300px' }}>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontStyle: 'normal',
              fontSize: '40px',
              color: '#071A3D',
              lineHeight: 1.2,
              margin: '0 0 24px 0',
            }}
          >
            A Principled<br />
            Approach to Global<br />
            Allocation
          </h2>

          {/* Gold divider line */}
          <div
            style={{
              width: '52px',
              height: '2px',
              backgroundColor: '#B4975A',
              marginBottom: '40px',
            }}
          />

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 400,
              fontSize: '16px',
              color: '#071A3DCC',
              lineHeight: 1.75,
              margin: 0,
            }}
          >
            We believe that true wealth management extends
            beyond mere returns. It is about the quiet confidence
            that comes from knowing your legacy is in the hands
            of stewards who value integrity as much as
            performance.
          </p>
        </div>

        {/* Right Column — 2x2 grid */}
        <div
          className="philosophy-grid"
          style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            rowGap: '52px',
            columnGap: '80px',
          }}
        >
          {philosophyItems.map((item) => (
            <div key={item.number} className="philosophy-item">
              <p
                className="item-number"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 400,
                  fontSize: '16px',
                  color: '#B4975A',
                  margin: '0 0 10px 0',
                }}
              >
                {item.number}
              </p>

              <p
                className="item-title"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 700,
                  fontSize: '16px',
                  color: '#071A3D',
                  margin: '0 0 12px 0',
                  letterSpacing: '0.02em',
                }}
              >
                {item.title}
              </p>

              <p
                className="item-desc"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: '16px',
                  color: '#071A3DCC',
                  lineHeight: 1.7,
                  margin: 0,
                  maxWidth: '220px',
                }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .philosophy-section {
            padding: 48px 24px !important;
          }
          .philosophy-inner {
            flex-direction: column !important;
            gap: 40px !important;
            align-items: center !important;
          }
          .philosophy-left {
            flex: unset !important;
            width: 100% !important;
            text-align: center !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
          }
          .philosophy-grid {
            grid-template-columns: 1fr 1fr !important;
            column-gap: 32px !important;
            row-gap: 40px !important;
            width: 100% !important;
          }
          .philosophy-item {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
          }
          .item-number {
            font-size: 20px !important;
          }
          .item-desc {
            max-width: 100% !important;
          }
        }

        @media (max-width: 480px) {
          .philosophy-grid {
            grid-template-columns: 1fr !important;
          }
          .philosophy-left h2 {
            font-size: 28px !important;
          }
        }
      `}</style>
    </section>
  )
}

export default Philosophy