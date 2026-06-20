import React from 'react'
import { Link } from 'react-router-dom'
import heroImg from '../Components/Images/hero.png'

export const Hero = () => {
  return (
    <section
      className="tb-hero-section"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        boxSizing: 'border-box',
      }}
    >

      {/* Background Image */}
      <img
        src={heroImg}
        alt="Building Wealth Through Strategic Banking"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          position: 'absolute',
          inset: 0,
        }}
      />

      {/* Dark Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, rgba(0, 21, 14, 0.9) 0%, rgba(0, 21, 14, 0.4) 100%)',
        }}
      />

      {/* Content */}
      <div
        className="tb-hero-content"
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          textAlign: 'center',
          padding: '0 24px',
          boxSizing: 'border-box',
        }}
      >

        {/* Heading */}
        <h1
          className="tb-hero-heading"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontSize: '52px',
            color: '#FFFFFF',
            margin: '0 0 24px 0',
            lineHeight: 1.2,
            maxWidth: '900px',
          }}
        >
          Building Wealth Through<br />Strategic Banking
        </h1>

        {/* Subtext */}
        <p
          className="tb-hero-sub"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 400,
            fontSize: '18px',
            color: '#FFFFFFCC',
            margin: '0 0 40px 0',
            lineHeight: 1.6,
            maxWidth: '650px',
          }}
        >
          Thornbury Reserve provides disciplined banking and wealth
          solutions designed to preserve capital, uncover opportunities,
          and create sustainable growth.
        </p>

        {/* Buttons */}
        <div
          className="tb-hero-buttons"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <Link
            to="/banking"
            className="tb-hero-btn"
            style={{
              backgroundColor: '#0B2B22',
              border: '1px solid #C8EADC',
              borderRadius: '6px',
              padding: '14px 28px',
              textDecoration: 'none',
              display: 'inline-block',
            }}
          >
            <span style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: '14px', color: '#FFFFFF' }}>
              Explore Banking
            </span>
          </Link>

          <Link
            to="/approach"
            className="tb-hero-btn"
            style={{
              backgroundColor: 'transparent',
              border: '1px solid #FFFFFF',
              borderRadius: '6px',
              padding: '14px 28px',
              textDecoration: 'none',
              display: 'inline-block',
            }}
          >
            <span style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 600, fontSize: '14px', color: '#FFFFFF' }}>
              Our Banking Approach
            </span>
          </Link>
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .tb-hero-section {
            min-height: 60vh !important;
          }
          .tb-hero-content {
            justify-content: center !important;
            min-height: 60vh !important;
            padding-top: 40px !important;
            padding-bottom: 40px !important;
          }
          .tb-hero-heading {
            font-size: 32px !important;
            margin-bottom: 16px !important;
          }
          .tb-hero-sub {
            font-size: 14px !important;
            margin-bottom: 28px !important;
          }
          .tb-hero-buttons {
            flex-direction: column !important;
            width: 100%;
            max-width: 300px;
          }
          .tb-hero-btn {
            width: 100% !important;
            text-align: center !important;
            box-sizing: border-box !important;
          }
        }

        @media (max-width: 480px) {
          .tb-hero-heading {
            font-size: 28px !important;
          }
          .tb-hero-sub {
            font-size: 13px !important;
          }
        }
      `}</style>

    </section>
  )
}

export default Hero