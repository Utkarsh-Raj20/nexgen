import React, { useEffect } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';

const Contact: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-transition">
      <div className="page-header">
        <div className="container">
          <h1>Contact <span>Us</span></h1>
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
        </div>
      </div>
      
      <section className="section">
        <div className="container">
          <div className="grid grid-2">
            <div>
              <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Get In <span style={{ color: 'var(--primary-color)' }}>Touch</span></h2>
              <p className="mb-4" style={{ color: '#666' }}>Have a question about our products or services? Feel free to send us a message and we'll get back to you as soon as possible.</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--gray-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-color)' }}>
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 style={{ margin: 0 }}>Location</h4>
                    <p style={{ margin: 0, color: '#666', lineHeight: 1.6 }}>Shri Jagjit Building, Jeewan Nagar Road<br/>Ludhiana, Punjab 141010</p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--gray-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-color)' }}>
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 style={{ margin: 0 }}>Phone</h4>
                    <p style={{ margin: 0, color: '#666', lineHeight: 1.6 }}>+91-82838-17515<br/>+91-96461-65514</p>
                  </div>
                </div>
                
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--gray-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-color)' }}>
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 style={{ margin: 0 }}>Email & Web</h4>
                    <p style={{ margin: 0, color: '#666', lineHeight: 1.6 }}>info@nexgenprototype.com<br/>www.nexgenprototype.com</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <div style={{ background: 'var(--light-bg)', padding: '2.5rem', borderRadius: '8px', boxShadow: '0 15px 40px rgba(0,0,0,0.08)' }}>
                <h3 className="mb-4">Send a Message</h3>
                <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div className="form-group">
                    <input type="text" className="form-input" placeholder="Your Name" />
                  </div>
                  <div className="form-group">
                    <input type="email" className="form-input" placeholder="Your Email" />
                  </div>
                  <div className="form-group">
                    <input type="text" className="form-input" placeholder="Subject" />
                  </div>
                  <div className="form-group">
                    <textarea className="form-input" placeholder="Your Message" rows={4}></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>
                    Send Message <Send size={18} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ height: '500px', width: '100%', position: 'relative' }}>
        <iframe 
          width="100%" 
          height="100%" 
          id="gmap_canvas" 
          src={"https://maps.google.com/maps?width=600&height=400&hl=en&q=nexgen+prototype,+focal+point&t=&z=14&ie=UTF8&iwloc=B&output=embed"}
          frameBorder="0" 
          scrolling="no" 
          marginHeight={0} 
          marginWidth={0}
          title="Google Map Location"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
