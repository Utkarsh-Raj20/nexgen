import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { services } from '../data/services';

const Services: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-transition">
      <div className="page-header">
        <div className="container">
          <h1>Our <span>Services</span></h1>
          <div className="breadcrumb">
            <a href="/">Home</a> / <span>Services</span>
          </div>
        </div>
      </div>
      
      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {services.map(service => (
              <div key={service.id} className="card text-center animate-fade-in">
                <div className="card-img-wrap" style={{ padding: 0 }}>
                  <img src={`/${service.image}`} alt={service.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="card-content">
                  <h3 className="mb-2">{service.title}</h3>
                  <p>{service.description}</p>
                  <Link to={`/services/${service.id}`} className="btn btn-outline mt-auto" style={{ marginTop: '1.5rem' }}>View Details &rarr;</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
