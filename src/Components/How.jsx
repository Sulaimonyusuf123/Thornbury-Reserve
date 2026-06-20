import React from 'react'
import aboutImg from '../Components/Images/how1.png'
import { FiArrowRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import card1 from '../Components/Images/card1.png'
import card2 from '../Components/Images/card1.png'
import card3 from '../Components/Images/card1.png'
import card4 from '../Components/Images/card1.png'
import card5 from '../Components/Images/card1.png'
import card6 from '../Components/Images/card1.png'
import card7 from '../Components/Images/card1.png'
import card8 from '../Components/Images/card1.png'
import card9 from '../Components/Images/card1.png'
import card10 from '../Components/Images/card1.png'
import {Footer} from "../Components/Footer"

const css = `
/* ============ TABLET ============ */
@media (max-width: 900px) {

  .how-hero-img {
    height: 300px !important;
  }

  .how-hero-title {
    font-size: 36px !important;
  }

  .how-navy-grid {
    gap: 32px !important;
  }

  .how-navy {
    padding: 60px 24px !important;
  }

  .how-platforms-grid {
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 16px !important;
  }

  .how-container {
    padding: 0 24px !important;
  }

  .how-inner {
    padding-left: 0 !important;
  }
}

/* ============ MOBILE ============ */
@media (max-width: 480px) {

  .how-hero-img {
    height: 220px !important;
  }

  .how-hero-title {
    font-size: 26px !important;
    text-align: center !important;
    padding: 0 16px !important;
  }

  .how-navy {
    padding: 48px 16px !important;
  }

  .how-navy-grid {
    gap: 24px !important;
  }

  .how-navy-left p {
    font-size: 20px !important;
    text-align: center !important;
  }

  .how-navy-right h2 {
    font-size: 22px !important;
    text-align: center !important;
  }

  .how-navy-right p {
    font-size: 14px !important;
    text-align: center !important;
  }

  .how-container {
    padding: 0 16px !important;
  }

  .how-platforms-heading {
    font-size: 22px !important;
    text-align: center !important;
  }

  .how-platforms-grid {
    grid-template-columns: 1fr !important;
    gap: 16px !important;
  }

  .how-platform-card {
    padding: 16px !important;
  }

  .how-visit-link {
    justify-content: center !important;
  }

  .how-inner {
    padding-left: 0 !important;
  }
}
`

/* 
  Single shared Container — all sections use this.
  maxWidth 1100px, centred, with 48px side padding.
*/
const Container = ({ children, style = {} }) => (
  <div
    className="how-container"
    style={{
      maxWidth: '1100px',
      margin: '0 auto',
      width: '100%',
      padding: '0 48px',
      boxSizing: 'border-box',
      ...style,
    }}
  >
    {children}
  </div>
)

/*
  Shared inner wrapper — gives every section the same left indent
  and caps the right edge at 700px of content.
  Used by BOTH the info section and the platforms section so
  left and right edges are guaranteed to be identical.
*/
const Inner = ({ children }) => (
  <div
    className="how-inner"
    style={{
      paddingLeft: '100px',
      maxWidth: '800px',   /* 100px indent + 700px content = 800px total */
      boxSizing: 'border-box',
    }}
  >
    {children}
  </div>
)

const platforms = [
  { id: 1,  image: card1},
  { id: 2,  image: card2 },
  { id: 3,  image: card3},
  { id: 4,  image: card4 },
  { id: 5,  image: card5 },
  { id: 6,  image: card6},
  { id: 7,  image: card7},
  { id: 8,  image: card8},
  { id: 9,  image: card9},
  { id: 10, image: card10 },
]

export const How = () => {
  return (
    <>
      <style>{css}</style>
      <div>

        {/* ── HERO ── */}
        <div style={{ position: 'relative', width: '100%' }}>
          <img
            className="how-hero-img"
            src={aboutImg}
            alt="How to invest"
            style={{
              width: '100%',
              height: '500px',
              objectFit: 'cover',
              objectPosition: 'center',
              display: 'block',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(0, 48, 73, 0.45)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <h1
              className="how-hero-title"
              style={{
                fontFamily: 'Operetta 18, Georgia, serif',
                fontWeight: 300,
                fontSize: '52px',
                color: '#FFFFFF',
                margin: 0,
              }}
            >
              How to invest
            </h1>
          </div>
        </div>

        {/* ── INFO SECTION ── */}
        <section
          className="how-navy"
          style={{
            backgroundColor: '#F8F5E6',
            width: '100%',
            boxSizing: 'border-box',
            paddingTop: '80px',
            paddingBottom: '80px',
          }}
        >
          <Container>
            <Inner>
              <div
                className="how-navy-grid"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '40px',
                }}
              >
                {/* Intro statement */}
                <div className="how-navy-left">
                  <p
                    style={{
                      fontFamily: 'Operetta 18, Georgia, serif',
                      fontWeight: 400,
                      fontSize: '28px',
                      color: '#003049',
                      margin: 0,
                      lineHeight: 1.35,
                      textAlign: 'left',
                    }}
                  >
                    RIT's shares can be held or purchased via a financial
                    adviser, stockbroker, or an online investment platform.
                  </p>
                </div>

                {/* Brokers and intermediaries */}
                <div className="how-navy-right">
                  <h2
                    style={{
                      fontFamily: 'Operetta 18, Georgia, serif',
                      fontWeight: 400,
                      fontSize: '26px',
                      color: '#003049',
                      margin: '0 0 14px 0',
                      lineHeight: 1.3,
                      textAlign: 'left',
                    }}
                  >
                    Brokers and intermediaries
                  </h2>

                  <p
                    style={{
                      fontFamily: 'Operetta 18, Georgia, serif',
                      fontWeight: 400,
                      fontSize: '15px',
                      color: '#003049',
                      margin: '0 0 16px 0',
                      lineHeight: 1.6,
                      textAlign: 'left',
                    }}
                  >
                    RIT is a publicly listed company on the London Stock Exchange,
                    and you can buy shares through a broker or financial intermediary.
                  </p>

                  <p
                    style={{
                      fontFamily: 'Operetta 18, Georgia, serif',
                      fontWeight: 400,
                      fontSize: '15px',
                      color: '#003049',
                      margin: '0 0 4px 0',
                      lineHeight: 1.6,
                      textAlign: 'left',
                    }}
                  >
                    SEDOL no. 0736639
                  </p>
                  <p
                    style={{
                      fontFamily: 'Operetta 18, Georgia, serif',
                      fontWeight: 400,
                      fontSize: '15px',
                      color: '#003049',
                      margin: 0,
                      lineHeight: 1.6,
                      textAlign: 'left',
                    }}
                  >
                    ISIN code GB0007366395
                  </p>
                </div>
              </div>
            </Inner>
          </Container>
        </section>

        {/* ── INVESTMENT PLATFORMS ── */}
        <section
          style={{
            backgroundColor: '#F8F5E6',
            width: '100%',
            padding: '80px 0',
            boxSizing: 'border-box',
          }}
        >
          <Container>
            {/* Same <Inner> wrapper = guaranteed identical left & right edges */}
            <Inner>

              <h2
                className="how-platforms-heading"
                style={{
                  fontFamily: 'Operetta 18, Georgia, serif',
                  fontWeight: 300,
                  fontSize: '32px',
                  color: '#003049',
                  margin: '0 0 40px 0',
                  fontStyle: 'italic',
                }}
              >
                Investment platforms
              </h2>

              <div
                className="how-platforms-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '24px',
                }}
              >
                {platforms.map((platform) => (
                  <div
                    key={platform.id}
                    className="how-platform-card"
                    style={{
                    
                      padding: '20px',
                      boxSizing: 'border-box',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '16px',
                    }}
                  >
                    <div
                      style={{
                        width: '100%',
                        height: '56px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <img
                        src={platform.image}
                        
                        style={{
                          maxWidth: '100%',
                          maxHeight: '100px',
                          objectFit: 'contain',
                        }}
                      />
                    </div>

                    <div
                      className="how-visit-link"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginTop: '20px'
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontWeight: 400,
                          fontSize: '13px',
                          color: '#003049',
                        }}
                      >
                        Visit site
                      </span>
                      <div
                        style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          backgroundColor: '#DCB132',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          cursor: 'pointer',
                        }}
                      >
                        <FiArrowRight size={10} color="#FFFFFF" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <p>Explore how investment companies work and discover how to invest with up-to-date information on the
platforms and their associated costs on The Association of Investment Companies (AIC) website.</p>

<p>J. Rothschild Capital Management Limited does not provide investment advice or make personal
recommendations and you should only consider investments that are right for you. An investment in an
investment trust involves risk. If you are in any doubt about the suitability of an investment, you should
speak to an independent financial adviser. Before investing in RIT shares, we strongly recommend you
read the documentation in the Regulatory Disclosures section of the website, which contains key
information.</p>

<p>
We do not sponsor, maintain, or have any control over the content of the above websites. Therefore, we
are not responsible for the adequacy or accuracy of any of the information you may view, nor do we
undertake to ensure successful transmission to any linked website.</p>
              </div>

            </Inner>
          </Container>
          
        </section>
<Footer/>
      </div>
    </>
  )
}