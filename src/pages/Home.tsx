import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import WorkFilter from '../components/WorkFilter';
import Testimonials from '../components/Testimonials';
import Clients from '../components/Clients';
import Facts from '../components/Facts';
import { Settings, PenTool, BookOpen } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const RevealSection: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = 'reveal' }) => {
  const [ref, isInView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`${className} ${isInView ? 'visible' : ''}`}>
      {children}
    </div>
  );
};

const Home: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      <HeroSlider />

      {/* About Preview */}
      <section className="section bg-light">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center' }}>
            <RevealSection className="reveal-left">
              <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: 'var(--secondary-color)' }}>
                We are <span style={{ color: 'var(--primary-color)' }}>ISO 9001:2015</span> Certified Company
              </h2>
              <p className="mb-3" style={{ fontSize: '1.1rem', color: '#555' }}>
                Some of Our Recent Installations of 3D Printers, All Over India. We have a customer base ranging from Engineers, Educational Organizations, Industrial clients as well as Individuals.
              </p>
              <h4 className="mb-1" style={{ color: 'var(--primary-color)' }}>1. PAN INDIAN SERVICE SUPPORT</h4>
              <p className="mb-3" style={{ color: '#666' }}>24X7 Dedicated Support made us the most popular Brand of 3D Printer in India.</p>
              <h4 className="mb-1" style={{ color: 'var(--primary-color)' }}>2. CUSTOMERS FROM VARIOUS SEGMENT</h4>
              <p className="mb-4" style={{ color: '#666' }}>We provide high-quality services to clients across many sectors.</p>
              
              <Link to="/about" className="btn btn-outline">Read More</Link>
            </RevealSection>
            <RevealSection className="reveal-right">
              <img src="/images/about-image.jpg" alt="About Nexgen Prototype" style={{ width: '100%', borderRadius: '8px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section">
        <div className="container">
          <RevealSection>
            <div className="section-title">
              <h2>Our <span>Services</span></h2>
            </div>
          </RevealSection>
          
          <RevealSection className="reveal-stagger">
            <div className="grid grid-3">
              <div className="card text-center">
                <div className="card-img-wrap" style={{ padding: 0 }}>
                  <img src="/images/mech.jpg" alt="Mechanical Engg. Services" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div className="card-overlay">
                    <Link to="/services/mechanical" className="btn btn-primary">Explore →</Link>
                  </div>
                </div>
                <div className="card-content">
                  <Settings size={36} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
                  <h3>Mechanical Engg. Services</h3>
                  <Link to="/services/mechanical" className="btn btn-outline mt-auto" style={{ marginTop: '1.5rem' }}>View →</Link>
                </div>
              </div>
              
              <div className="card text-center">
                <div className="card-img-wrap" style={{ padding: 0 }}>
                  <img src="/images/civil.jpg" alt="Civil Engg. Services" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div className="card-overlay">
                    <Link to="/services/civil" className="btn btn-primary">Explore →</Link>
                  </div>
                </div>
                <div className="card-content">
                  <PenTool size={36} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
                  <h3>Civil Engg. Services</h3>
                  <Link to="/services/civil" className="btn btn-outline mt-auto" style={{ marginTop: '1.5rem' }}>View →</Link>
                </div>
              </div>
              
              <div className="card text-center">
                <div className="card-img-wrap" style={{ padding: 0 }}>
                  <img src="/images/training_new.png" alt="Trainings" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div className="card-overlay">
                    <Link to="/services/trainings" className="btn btn-primary">Explore →</Link>
                  </div>
                </div>
                <div className="card-content">
                  <BookOpen size={36} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
                  <h3>Trainings</h3>
                  <Link to="/services/trainings" className="btn btn-outline mt-auto" style={{ marginTop: '1.5rem' }}>View →</Link>
                </div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Idea Banner — Parallax */}
      <section className="section section-dark text-center parallax-banner" style={{ padding: '6rem 0', backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(/images/bg/video-bg.jpg)' }}>
        <div className="container">
          <RevealSection>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', textTransform: 'uppercase' }}>Unleash your ideas. We'll help you</h2>
            <p style={{ fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto', opacity: 0.9 }}>
              We Provides Best in Class Services for 3D Printing, 3D Scanning, Reverse Engineering & Product Development. We have Years of Experience in Additive Manufacturing Field.
            </p>
          </RevealSection>
        </div>
      </section>

      <WorkFilter />
      <Testimonials />
      <Clients />
      <Facts />
    </div>
  );
};

export default Home;
