import React, { useEffect } from 'react';
import { CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-transition">
      <div className="page-header">
        <div className="container">
          <h1>About <span>Us</span></h1>
          <div className="breadcrumb">
            <a href="/">Home</a> / <span>About</span>
          </div>
        </div>
      </div>
      
      <section className="section">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center' }}>
            <div className="animate-fade-in">
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--secondary-color)' }}>
                We are <span style={{ color: 'var(--primary-color)' }}>ISO 9001:2015</span> Certified Company
              </h2>
              <p className="mb-4" style={{ fontSize: '1.1rem', color: '#555', lineHeight: 1.8 }}>
                NexGen Prototype is a leading provider of innovative prototyping solutions. We specialize in rapid prototyping, 3D printing, CNC machining, and product development services.
              </p>
              
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <CheckCircle color="var(--primary-color)" size={24} style={{ marginTop: '3px' }} />
                  <div>
                    <h4 style={{ marginBottom: '0.25rem' }}>PAN INDIAN SERVICE SUPPORT</h4>
                    <p style={{ color: '#666' }}>24X7 Dedicated Support made us most popular Brand of 3D Printer in India.</p>
                  </div>
                </li>
                <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <CheckCircle color="var(--primary-color)" size={24} style={{ marginTop: '3px' }} />
                  <div>
                    <h4 style={{ marginBottom: '0.25rem' }}>CUSTOMERS FROM VARIOUS SEGMENT</h4>
                    <p style={{ color: '#666' }}>We have Customer base from Engineers, Educational Organisations, Industrial as well as Individuals.</p>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="animate-fade-in" style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', top: '-15px', right: '-15px', bottom: '15px', left: '15px', border: '2px solid var(--primary-color)', borderRadius: '8px', zIndex: -1 }}></div>
              <img src="/images/about-image.jpg" alt="About Nexgen Prototype" style={{ width: '100%', borderRadius: '8px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
