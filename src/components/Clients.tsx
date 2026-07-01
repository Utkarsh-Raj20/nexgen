import React from 'react';

const clientLogos = [
  'ralson.png',
  'sura_logo.png',
  'National_Institute_of_Technology,_Srinagar_Logo.png',
  'proxima.png',
  'delhi_navy.png',
  'dashmesh-logo.png',
  'oxypc.png',
  'oew.png',
  'pac.png',
  'nirol.png',
  'skbikes.png'
];

const Clients: React.FC = () => {
  return (
    <section className="section" style={{ background: 'var(--light-bg)' }}>
      <div className="container text-center">
        <h2 className="mb-5" style={{ textTransform: 'uppercase', color: 'var(--secondary-color)' }}>
          Our <span style={{ color: 'var(--primary-color)' }}>Clients</span>
        </h2>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '2rem',
          justifyContent: 'center',
          alignItems: 'center',
          opacity: 0.8
        }}>
          {clientLogos.map((logo, idx) => (
            <div key={idx} style={{ flexBasis: '150px', display: 'flex', justifyContent: 'center' }}>
              <img 
                src={`/images/icons/${logo}`} 
                alt={`Client Logo ${idx + 1}`} 
                style={{ maxWidth: '120px', maxHeight: '80px', objectFit: 'contain', filter: 'grayscale(100%)', transition: 'var(--transition)' }}
                onMouseEnter={(e) => e.currentTarget.style.filter = 'grayscale(0%)'}
                onMouseLeave={(e) => e.currentTarget.style.filter = 'grayscale(100%)'}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Clients;
