import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: 'Industrial FDM',
    subtitle: 'Pratham Series — Made in India\nHeavy-Duty 3D Printers for\nPrototyping & Production',
    category: '3D Printer',
    link: '/products',
    linkText: 'Explore Printers',
    image: '/images/icons/product-13.png'
  },
  {
    id: 2,
    title: 'Precision DLP',
    subtitle: 'EKA Series — Resin 3D Printers\nMicron-Level Accuracy for\nJewellery, Dental & Miniatures',
    category: 'DLP Printer',
    link: '/products',
    linkText: 'View DLP Range',
    image: '/images/icons/product-7.png'
  },
  {
    id: 3,
    title: '3D Scanning',
    subtitle: 'Einscan Handheld Scanners\nCapture Real Objects with\nSurvey-Grade Precision',
    category: '3D Scanner',
    link: '/products',
    linkText: 'See Scanners',
    image: '/images/icons/product-9.png'
  },
  {
    id: 4,
    title: 'Design & Simulate',
    subtitle: 'CAD, Rendering & FEA Services\nFrom Concept to Validated\nProduction-Ready Design',
    category: 'Services',
    link: '/services',
    linkText: 'Our Services',
    image: '/images/icons/simulation_new.png'
  }
];

const HeroSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero hero-3d">
      {/* Content Overlay */}
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="hero-content-wrapper">
          {/* Left: Text content */}
          <div className="hero-text-area" key={`text-${currentSlide}`}>
            <span className="hero-category animate-fade-in">
              {slides[currentSlide].category}
            </span>
            <h1 className="hero-title animate-fade-in">
              {slides[currentSlide].title}
            </h1>
            <p className="hero-subtitle animate-fade-in" style={{ animationDelay: '0.1s' }}>
              {slides[currentSlide].subtitle}
            </p>
            <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <Link to={slides[currentSlide].link} className="btn btn-primary hero-cta">
                {slides[currentSlide].linkText}
                <ChevronRight size={18} />
              </Link>
            </div>
          </div>

          {/* Right: Slide Image */}
          <div className="hero-3d-space animate-fade-in" key={`img-${currentSlide}`} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <img 
              src={slides[currentSlide].image} 
              alt={slides[currentSlide].title} 
              style={{ maxWidth: '85%', maxHeight: '420px', objectFit: 'contain', filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.12))' }} 
            />
          </div>
        </div>

        {/* Slide indicators */}
        <div className="hero-dots">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`hero-dot ${currentSlide === idx ? 'active' : ''}`}
              aria-label={`Go to slide ${idx + 1}`}
            >
              <span className="hero-dot-progress" />
            </button>
          ))}
        </div>
      </div>

      {/* Bottom gradient fade into next section */}
      <div className="hero-gradient-bottom" />
    </section>
  );
};

export default HeroSlider;
