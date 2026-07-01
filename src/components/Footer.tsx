import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <>
      {/* Wave separator */}
      <div className="footer-wave">
        <svg viewBox="0 0 1200 60" preserveAspectRatio="none">
          <path d="M0,0 C300,60 900,0 1200,60 L1200,60 L0,60 Z" fill="#14213d" />
        </svg>
      </div>

      <footer>
        <div className="container">
          <div className="footer-top">
            <h2 className="mb-2" style={{ color: '#fff' }}>Have a <span className="text-primary">question?</span></h2>
            <Link to="/contact" className="btn btn-primary">
              Contact Us &rarr;
            </Link>
          </div>
          
          <hr style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '3rem 0' }} />
          
          <div className="footer-grid-4">
            {/* Brand */}
            <div>
              <div className="logo mb-2">
                <img src="/images/logo_sandeep.png" alt="Nexgen Prototype Logo" style={{ height: '45px' }} />
              </div>
              <p style={{ opacity: 0.7, fontSize: '0.9rem', lineHeight: 1.7 }}>
                Leading provider of innovative prototyping solutions. ISO 9001:2015 Certified.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 style={{ color: 'var(--primary-color)', fontSize: '1rem', marginBottom: '1.5rem' }}>Quick Links</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <Link to="/" style={{ opacity: 0.7, fontSize: '0.9rem' }}>Home</Link>
                <Link to="/about" style={{ opacity: 0.7, fontSize: '0.9rem' }}>About Us</Link>
                <Link to="/services" style={{ opacity: 0.7, fontSize: '0.9rem' }}>Services</Link>
                <Link to="/products" style={{ opacity: 0.7, fontSize: '0.9rem' }}>Products</Link>
                <Link to="/contact" style={{ opacity: 0.7, fontSize: '0.9rem' }}>Contact</Link>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 style={{ color: 'var(--primary-color)', fontSize: '1rem', marginBottom: '1.5rem' }}>Services</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <Link to="/services/mechanical" style={{ opacity: 0.7, fontSize: '0.9rem' }}>Mechanical Engg.</Link>
                <Link to="/services/civil" style={{ opacity: 0.7, fontSize: '0.9rem' }}>Civil Engg.</Link>
                <Link to="/services/trainings" style={{ opacity: 0.7, fontSize: '0.9rem' }}>Trainings</Link>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h4 style={{ color: 'var(--primary-color)', fontSize: '1rem', marginBottom: '1.5rem' }}>Contact</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <MapPin size={16} color="var(--primary-color)" style={{ marginTop: '3px', flexShrink: 0 }} />
                  <span style={{ opacity: 0.7, fontSize: '0.9rem', lineHeight: 1.5 }}>Shri Jagjit Building, Jeewan Nagar Road<br/>Ludhiana, Punjab 141010</span>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <Phone size={16} color="var(--primary-color)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span style={{ opacity: 0.7, fontSize: '0.9rem', lineHeight: 1.5 }}>+91-82838-17515<br/>+91-96461-65514</span>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <Mail size={16} color="var(--primary-color)" style={{ flexShrink: 0, marginTop: '3px' }} />
                  <span style={{ opacity: 0.7, fontSize: '0.9rem', lineHeight: 1.5 }}>info@nexgenprototype.com<br/>www.nexgenprototype.com</span>
                </div>
              </div>
            </div>
          </div>

          <hr style={{ borderColor: 'rgba(255,255,255,0.1)', marginBottom: '2rem' }} />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <p style={{ opacity: 0.5, fontSize: '0.85rem', margin: 0 }}>
              &copy; NEXGEN {new Date().getFullYear()} — All Rights Reserved
            </p>
            <div className="social-links">
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fa fa-facebook"></i></a>
              <a href="https://twitter.com/nexgenprototype" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><i className="fa fa-twitter"></i></a>
              <a href="https://www.instagram.com/nexgenprototype" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fa fa-instagram"></i></a>
              <a href="#" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fa fa-linkedin"></i></a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
