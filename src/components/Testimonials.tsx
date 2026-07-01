import React, { useState, useEffect } from 'react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "I recently had the pleasure of working with nexgen for their simulation, rendering, and drawing services and I must say, I was thoroughly impressed. From start to finish, their team provided top-notch services that exceeded my expectations.",
    name: "Karan",
    role: "Student"
  },
  {
    id: 2,
    quote: "The rendering services were also exceptional, providing us with high-quality images that truly brought our project to life. And their drawing services were precise and detailed, ensuring that every aspect of our project was accounted for.",
    name: "Sudhir",
    role: "Student"
  },
  {
    id: 3,
    quote: "Their team was always available to answer any questions or concerns we had and they worked tirelessly to ensure that our project was completed to our satisfaction. I highly recommend nexgen.",
    name: "Rahul",
    role: "Client"
  }
];

const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section section-dark parallax-banner" style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,0.82), rgba(0,0,0,0.82)), url(/images/bg/testimonial_bg.jpg)' }}>
      <div className="container text-center" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <Quote size={48} color="var(--primary-color)" style={{ marginBottom: '1.5rem' }} />
          <h2 className="mb-4" style={{ color: '#fff' }}>Testimonials</h2>
          
          <div className="testimonial-content animate-fade-in" key={current} style={{ minHeight: '180px' }}>
            {/* Avatar */}
            <div className="testimonial-avatar">
              {testimonials[current].name.charAt(0)}
            </div>

            <p style={{ fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '1.5rem', lineHeight: 1.8 }}>
              "{testimonials[current].quote}"
            </p>

            {/* Star rating */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.25rem', marginBottom: '1rem' }}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} fill="var(--primary-color)" color="var(--primary-color)" />
              ))}
            </div>

            <h4 style={{ color: 'var(--primary-color)', marginBottom: '0.2rem' }}>
              {testimonials[current].name}
            </h4>
            <span style={{ color: '#aaa', fontSize: '0.9rem' }}>
              — {testimonials[current].role}
            </span>
          </div>
          
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '2rem' }}>
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  border: 'none',
                  background: current === idx ? 'var(--primary-color)' : 'rgba(255,255,255,0.3)',
                  cursor: 'pointer',
                  transition: 'var(--transition)'
                }}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
