import React, { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { services } from '../data/services';
import type { SubService } from '../data/services';
import Breadcrumb from '../components/Breadcrumb';
import { useInView } from '../hooks/useInView';

const SubServiceRow: React.FC<{ sub: SubService; idx: number }> = ({ sub, idx }) => {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.1 });
  const isEven = idx % 2 === 0;

  return (
    <section 
      ref={ref} 
      className={`section ${isEven ? '' : 'bg-light'} reveal-${isEven ? 'left' : 'right'} ${isInView ? 'visible' : ''}`} 
      style={{ padding: '4rem 0' }}
    >
      <div className="container">
        <div className="mb-4">
          <h2 style={{ fontSize: '3rem', color: 'rgba(0,0,0,0.05)', fontWeight: 800, margin: 0, position: 'relative', top: '20px' }}>
            {String(idx + 1).padStart(2, '0')}
          </h2>
          <h3 style={{ fontSize: '1.8rem', color: 'var(--secondary-color)', display: 'flex', alignItems: 'center', gap: '0.5rem', position: 'relative' }}>
            <span style={{ color: 'var(--primary-color)' }}>/</span> {sub.title}
          </h3>
        </div>
        
        <div className="grid grid-2" style={{ alignItems: 'center' }}>
          {isEven ? (
            <>
              <div>
                <p className="mb-4" style={{ fontSize: '1.05rem', color: '#555', lineHeight: 1.8 }}>{sub.description}</p>
                <Link to="/contact" className="btn btn-outline">Get Quote</Link>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <img 
                  src={`/${sub.image}`} 
                  alt={sub.title} 
                  style={{ 
                    maxWidth: '100%', 
                    maxHeight: '350px', 
                    objectFit: 'contain',
                    borderRadius: '12px',
                    boxShadow: '0 15px 35px rgba(0,0,0,0.06)'
                  }} 
                />
              </div>
            </>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <img 
                  src={`/${sub.image}`} 
                  alt={sub.title} 
                  style={{ 
                    maxWidth: '100%', 
                    maxHeight: '350px', 
                    objectFit: 'contain',
                    borderRadius: '12px',
                    boxShadow: '0 15px 35px rgba(0,0,0,0.06)'
                  }} 
                />
              </div>
              <div>
                <p className="mb-4" style={{ fontSize: '1.05rem', color: '#555', lineHeight: 1.8 }}>{sub.description}</p>
                <Link to="/contact" className="btn btn-outline">Get Quote</Link>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

const ServiceDetail: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = services.find(s => s.id === serviceId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceId]);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <div className="page-transition">
      <div className="page-header">
        <div className="container">
          <h1>{service.title.split(' ')[0]} <span>{service.title.split(' ').slice(1).join(' ')}</span></h1>
          <Breadcrumb items={[
            { label: 'Home', to: '/' },
            { label: 'Services', to: '/services' },
            { label: service.title }
          ]} />
        </div>
      </div>
      
      {/* Intro Section */}
      <section className="section bg-light">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center' }}>
            <div className="animate-fade-in">
              <h2 className="mb-3" style={{ fontSize: '2.5rem', color: 'var(--secondary-color)' }}>
                About <span style={{ color: 'var(--primary-color)' }}>{service.title.split(' ')[0]}</span>
              </h2>
              <p className="mb-4" style={{ fontSize: '1.1rem', color: '#555', lineHeight: 1.8 }}>
                {service.longDescription}
              </p>
            </div>
            <div className="animate-fade-in text-center">
              <img src={`/${service.image}`} alt={service.title} style={{ maxWidth: '80%', borderRadius: '12px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Sub Services Stacked Layout */}
      {service.subServices && service.subServices.length > 0 && (
        <div style={{ paddingBottom: '3rem', overflow: 'hidden' }}>
          {service.subServices.map((sub, idx) => (
            <SubServiceRow key={idx} sub={sub} idx={idx} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ServiceDetail;
