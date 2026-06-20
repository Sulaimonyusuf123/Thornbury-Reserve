import React from 'react'
import reg1 from '../Components/Images/reg1.png'
import reg2 from '../Components/Images/reg1.png'
import reg3 from '../Components/Images/reg1.png'
import reg4 from '../Components/Images/reg1.png'

const regulators = [
  { icon: reg1, label: 'FCA REGULATED' },
  { icon: reg2, label: 'SEC REGISTERED' },
  { icon: reg3, label: 'TIER 1 CUSTODY' },
  { icon: reg4, label: 'ANNUAL AUDIT' },
]

export const Oversight = () => {
  return (
    <section
      className="oversight-section"
      style={{
        backgroundColor: '#FDFBF7',
        width: '100%',
        boxSizing: 'border-box',
        padding: '64px 120px',
        borderBottom: '1px solid #E5E1DA',
      }}
    >
      <div
        className="oversight-inner"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        {regulators.map((item) => (
          <div
            key={item.label}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '20px',
            }}
          >
            <img
              src={item.icon}
              alt={item.label}
              style={{
                width: '40px',
                height: '40px',
                objectFit: 'contain',
              }}
            />
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: '16px',
                color: '#071A3D',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                margin: 0,
                textAlign: 'center',
              }}
            >
              {item.label}
            </p>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .oversight-section {
            padding: 48px 24px !important;
          }
          .oversight-inner {
            display: grid !important;
            grid-template-columns: 1fr 1fr !important;
            gap: 40px !important;
            justify-items: center !important;
          }
        }
      `}</style>
    </section>
  )
}

export default Oversight