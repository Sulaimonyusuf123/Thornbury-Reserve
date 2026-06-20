import React from 'react'
import { Link } from 'react-router-dom'
import service1 from '../Components/Images/service1.png'
import service2 from '../Components/Images/service2.png'
import service3 from '../Components/Images/service3.png'

const css = `
/* ============ TABLET ============ */
@media (max-width: 900px) {
  .featured-wrapper {
    padding: 60px 32px !important;
  }
  .featured-header {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 16px !important;
  }
  .featured-cards {
    grid-template-columns: repeat(2, 1fr) !important;
  }
}

/* ============ MOBILE ============ */
@media (max-width: 480px) {
  .featured-wrapper {
    padding: 48px 20px !important;
  }

  .featured-eyebrow {
    font-size: 14px !important;
  }

  .featured-heading {
    font-size: 22px !important;
  }

  .featured-cards {
    grid-template-columns: 1fr !important;
    gap: 20px !important;
  }

  .featured-card-title {
    font-size: 18px !important;
  }

  .featured-card-rate {
    font-size: 18px !important;
  }

  .featured-card-desc {
    font-size: 14px !important;
  }

  .featured-tier-deposit {
    gap: 24px !important;
  }
}
`

const services = [
  {
    image: service1,
    badge: 'PREMIUM',
    title: 'Private Growth Banking',
    rate: '8-12%',
    description: 'High-touch banking for growth-oriented portfolios across European and North American sectors.',
    tier: 'EXECUTIVE',
    deposit: '$250,000',
  },
  {
    image: service2,
    badge: 'EXCLUSIVE',
    title: 'Reserve Wealth Banking',
    rate: '6-8%',
    description: 'Our flagship multi-service banking program prioritizing asset protection and to have a steady yield.',
    tier: 'PLATINUM',
    deposit: '$500,000',
  },
  {
    image: service3,
    badge: 'GLOBAL',
    title: 'Global Opportunity Banking',
    rate: '10-15%',
    description: 'Specialized banking strategies for high-net-worth clients targeting emerging market growth.',
    tier: 'ULTRA',
    deposit: '$1,000,000',
  },
]

export const Featured = () => {
  return (
    <>
      <style>{css}</style>

      <section
        className="featured-wrapper"
        style={{
          width: '100%',
          backgroundColor: '#FCF9F3',
          padding: '80px 48px',
          boxSizing: 'border-box',
        }}
      >

        {/* ── HEADER ── */}
        <div
          className="featured-header"
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '48px',
          }}
        >
          <div>
            <p
              className="featured-eyebrow"
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontWeight: 400,
                fontSize: '16px',
                color: '#C6A15B',
                letterSpacing: '0.15em',
                margin: '0 0 12px 0',
                textTransform: 'uppercase',
              }}
            >

              <img src="" alt="" />
              Current Offerings
            </p>

            <h2
              className="featured-heading"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 400,
                fontSize: '28px',
                color: '#00150E',
                margin: 0,
              }}
            >
              Featured Banking Services
            </h2>
          </div>

          <Link
            to="/services"
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 400,
              fontSize: '15px',
              color: '#00150E',
              textDecoration: 'none',
              paddingBottom: '4px',
              borderBottom: '1px solid #00150E',
            }}
          >
            View All Services
          </Link>
        </div>

        {/* ── CARDS ── */}
        <div
          className="featured-cards"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px',
          }}
        >
          {services.map((service) => (
            <div
              key={service.title}
              style={{
                border: '1px solid #C1C8C4',
                borderRadius: '4px',
                overflow: 'hidden',
                boxSizing: 'border-box',
              }}
            >

              {/* Image with Badge */}
              <div style={{ position: 'relative', width: '100%', height: '200px' }}>
                <img
                  src={service.image}
                  alt={service.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    backgroundColor: '#00150E',
                    padding: '6px 16px',
                    borderRadius: '2px',
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Montserrat', sans-serif",
                      fontWeight: 600,
                      fontSize: '11px',
                      color: '#FFFFFF',
                      letterSpacing: '0.1em',
                    }}
                  >
                    {service.badge}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '24px', boxSizing: 'border-box' }}>

                {/* Title + Rate */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    marginBottom: '4px',
                  }}
                >
                  <h3
                    className="featured-card-title"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 400,
                      fontSize: '20px',
                      color: '#00150E',
                      margin: 0,
                    }}
                  >
                    {service.title}
                  </h3>
                  <span
                    className="featured-card-rate"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 400,
                      fontSize: '22px',
                      color: '#00150E',
                    }}
                  >
                    {service.rate}
                  </span>
                </div>

                {/* Target Performance */}
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 400,
                    fontSize: '12px',
                    color: '#8A8F8C',
                    letterSpacing: '0.05em',
                    margin: '0 0 20px 0',
                    textTransform: 'uppercase',
                  }}
                >
                  Target Performance
                </p>

                {/* Description */}
                <p
                  className="featured-card-desc"
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 400,
                    fontSize: '15px',
                    color: '#414845',
                    lineHeight: 1.7,
                    margin: '0 0 24px 0',
                  }}
                >
                  {service.description}
                </p>

                {/* Divider */}
                <div
                  style={{
                    height: '1px',
                    backgroundColor: '#C1C8C4',
                    marginBottom: '20px',
                  }}
                />

                {/* Tier + Deposit */}
                <div
                  className="featured-tier-deposit"
                  style={{
                    display: 'flex',
                    gap: '40px',
                  }}
                >
                  <div>
                    <p
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 400,
                        fontSize: '11px',
                        color: '#8A8F8C',
                        margin: '0 0 4px 0',
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                      }}
                    >
                      Tier Level
                    </p>
                    <p
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 700,
                        fontSize: '14px',
                        color: '#00150E',
                        margin: 0,
                      }}
                    >
                      {service.tier}
                    </p>
                  </div>

                  <div>
                    <p
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 400,
                        fontSize: '11px',
                        color: '#8A8F8C',
                        margin: '0 0 4px 0',
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                      }}
                    >
                      Min. Deposit
                    </p>
                    <p
                      style={{
                        fontFamily: "'Montserrat', sans-serif",
                        fontWeight: 700,
                        fontSize: '14px',
                        color: '#00150E',
                        margin: 0,
                      }}
                    >
                      {service.deposit}
                    </p>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </section>
    </>
  )
}