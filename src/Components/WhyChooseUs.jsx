import React from 'react'
import iconsImg from '../Components/Images/icons.png'

const css = `
/* ============ TABLET ============ */
@media (max-width: 900px) {
  .why-wrapper {
    padding: 60px 32px !important;
  }
}

/* ============ MOBILE ============ */
@media (max-width: 480px) {
  .why-wrapper {
    padding: 48px 20px !important;
  }

  .why-heading {
    font-size: 18px !important;
    margin-bottom: 32px !important;
  }

  .why-grid {
    grid-template-columns: 1fr !important;
    row-gap: 32px !important;
    column-gap: 0 !important;
  }

  .why-item-title {
    font-size: 16px !important;
  }

  .why-item-desc {
    font-size: 14px !important;
  }
}
`

const advantages = [
  {
    title: 'Unbiased Stewardship',
    description: 'We are an independent banking institution with no proprietary products, ensuring our interests are purely aligned with yours.',
  },
  {
    title: 'Institutional-Grade Banking Research',
    description: "Access to proprietary data sets and primary research usually reserved for the world's largest sovereign funds.",
  },
  {
    title: 'Precision Banking Execution',
    description: 'Our banking desk utilizes advanced systems to minimize slippage and optimize transactions across global time zones.',
  },
  {
    title: 'Multi-Generational Focus',
    description: 'Banking and wealth management built for decades, not fiscal quarters, with integrated tax and estate planning.',
  },
]

export const WhyChooseUs = () => {
  return (
    <>
      <style>{css}</style>

      <section
        className="why-wrapper"
        style={{
          width: '100%',
          backgroundColor: '#00150E',
          padding: '80px 48px',
          boxSizing: 'border-box',
        }}
      >

        {/* ── HEADING ── */}
        <h2
          className="why-heading"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 400,
            fontSize: '16px',
            color: '#FFFFFF',
            margin: '0 0 48px 0',
          }}
        >
          The Thornbury Banking Advantage
        </h2>

        {/* ── GRID ── */}
        <div
          className="why-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            rowGap: '40px',
            columnGap: '80px',
          }}
        >
          {advantages.map((item) => (
            <div
              key={item.title}
              style={{
                display: 'flex',
                gap: '14px',
                alignItems: 'flex-start',
              }}
            >
              {/* Icon */}
              <img
                src={iconsImg}
                alt="check"
                style={{
                  width: '20px',
                  height: '20px',
                  objectFit: 'contain',
                  flexShrink: 0,
                  marginTop: '2px',
                }}
              />

              {/* Text Content */}
              <div>
                <h3
                  className="why-item-title"
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 400,
                    fontSize: '16px',
                    color: '#FFFFFF',
                    margin: '0 0 10px 0',
                  }}
                >
                  {item.title}
                </h3>
                <p
                  className="why-item-desc"
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 400,
                    fontSize: '16px',
                    color: '#FFFFFF99',
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </section>
    </>
  )
}