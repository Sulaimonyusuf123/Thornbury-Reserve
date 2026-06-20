import React from 'react'
import { Link } from 'react-router-dom'
import centerImg from '../Components/Images/center.png'

const css = `
/* ============ TABLET ============ */
@media (max-width: 900px) {
  .intel-wrapper {
    padding: 60px 32px !important;
  }
  .intel-grid {
    grid-template-columns: 1fr !important;
    gap: 40px !important;
  }
}

/* ============ MOBILE ============ */
@media (max-width: 480px) {
  .intel-wrapper {
    padding: 48px 20px !important;
  }

  .intel-eyebrow {
    font-size: 14px !important;
  }

  .intel-heading {
    font-size: 22px !important;
  }

  .intel-article-title {
    font-size: 18px !important;
  }

  .intel-article-desc {
    font-size: 14px !important;
  }
}
`

const articles = [
  {
    category: 'BANKING STRATEGY',
    title: 'Capital Preservation in Inflationary Cycles',
    description: 'Exploring the tactical use of hard assets and banking instruments to maintain purchasing',
  },
  {
    category: 'CREDIT MARKETS',
    title: 'Digital Infrastructure Financing in Southeast Asia',
    description: 'How banking capital is shaping the next decade of technological expansion in the...',
  },
  {
    category: 'GOVERNANCE',
    title: 'The Future of Sustainable Banking',
    description: 'Bridging the gap between ethical mandates and wealth generation in modern banking...',
  },
]

export const Intelligence = () => {
  return (
    <>
      <style>{css}</style>

      <section
        className="intel-wrapper"
        style={{
          width: '100%',
          backgroundColor: '#F0EEE8',
          padding: '80px 48px',
          boxSizing: 'border-box',
        }}
      >

        {/* ── HEADER ── */}
        <div style={{ marginBottom: '48px' }}>
          <p
            className="intel-eyebrow"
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
            Knowledge Center
          </p>

          <h2
            className="intel-heading"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 400,
              fontSize: '28px',
              color: '#00150E',
              margin: 0,
            }}
          >
            Market Intelligence
          </h2>
        </div>

        {/* ── CONTENT GRID ── */}
        <div
          className="intel-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.6fr 1fr',
            gap: '40px',
            alignItems: 'start',
          }}
        >

          {/* LEFT - Featured Image Card */}
          <div
            style={{
              position: 'relative',
              width: '100%',
            }}
          >
            <img
              src={centerImg}
              alt="Navigating Global Markets"
              style={{
                width: '100%',
                height: 'auto',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>

          {/* RIGHT - Article List */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {articles.map((article, index) => (
              <div
                key={article.title}
                style={{
                  paddingBottom: '24px',
                  marginBottom: index < articles.length - 1 ? '24px' : '0',
                  borderBottom: index < articles.length - 1 ? '1px solid #C1C8C4' : 'none',
                }}
              >
                {/* Category */}
                <p
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 400,
                    fontSize: '13px',
                    color: '#C6A15B',
                    letterSpacing: '0.1em',
                    margin: '0 0 10px 0',
                    textTransform: 'uppercase',
                  }}
                >
                  {article.category}
                </p>

                {/* Title */}
                <Link
                  to="/article"
                  style={{
                    textDecoration: 'none',
                  }}
                >
                  <h3
                    className="intel-article-title"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontWeight: 400,
                      fontSize: '20px',
                      color: '#00150E',
                      margin: '0 0 12px 0',
                    }}
                  >
                    {article.title}
                  </h3>
                </Link>

                {/* Description */}
                <p
                  className="intel-article-desc"
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontWeight: 400,
                    fontSize: '15px',
                    color: '#414845',
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {article.description}
                </p>
              </div>
            ))}
          </div>

        </div>

      </section>
    </>
  )
}