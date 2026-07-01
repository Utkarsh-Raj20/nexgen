import React, { useEffect } from 'react';
import { CheckCircle2, Award, Zap, Factory, ShieldCheck, Clock, Settings, GraduationCap, Monitor, Building2, ServerCog } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';

const About: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-transition">
      <div className="page-header">
        <div className="container">
          <h1>About <span>Us</span></h1>
          <Breadcrumb items={[
            { label: 'Home', to: '/' },
            { label: 'About Us' }
          ]} />
        </div>
      </div>
      
      {/* Introduction Section */}
      <section className="section bg-light">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center' }}>
            <div className="animate-fade-in">
              <h2 style={{ fontSize: '2.2rem', marginBottom: '1.5rem', color: 'var(--secondary-color)', lineHeight: 1.3 }}>
                Leading Solution Provider in <span style={{ color: 'var(--primary-color)' }}>North India</span>
              </h2>
              <p className="mb-4" style={{ fontSize: '1.1rem', color: '#555', lineHeight: 1.8 }}>
                At the onset, we would like to introduce <strong>NEXGEN PROTOTYPE</strong> as one of the leading CAD/CAM/CAE/3D Printing/Reverse Engineering/Inspection solution providers in the North Indian Region. 
              </p>
              <p className="mb-4" style={{ fontSize: '1.1rem', color: '#555', lineHeight: 1.8 }}>
                Since inception NEXGEN PROTOTYPE has been in the forefront position for delivering Product Design, Part, Tool & Mold Manufacturing, Simulation and Analysis, 3D Printing / Prototyping, Scanning / Reverse Engineering and Inspection Solutions and Engineering Services.
              </p>
              
              <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '8px', borderLeft: '4px solid var(--primary-color)', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                <h4 style={{ color: 'var(--secondary-color)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <Award color="var(--primary-color)" /> MAKE3D – Authorized Reseller
                </h4>
                <p style={{ margin: 0, color: '#666' }}>
                  We at NEXGEN PROTOTYPE Provide and Offer "Value to the Solutions and Services" by Assuring 100% Implementation, Providing Intensive Training / Guidance, and help customers achieve Prompt ROI.
                </p>
              </div>
            </div>
            
            <div className="animate-fade-in" style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
              <div style={{ position: 'absolute', top: '-15px', right: '15px', bottom: '15px', left: '-15px', border: '2px solid var(--primary-color)', borderRadius: '8px', zIndex: -1 }}></div>
              <img src="/images/about-image.jpg" alt="About Nexgen Prototype" style={{ width: '90%', borderRadius: '8px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure & Training */}
      <section className="section">
        <div className="container">
          <div className="section-title">
            <h2>Implementation & <span>Support</span></h2>
            <p style={{ maxWidth: '800px', margin: '0 auto', color: '#666', fontSize: '1.1rem' }}>
              For Successful Implementation of the Solutions, we provide training, support and engineering services through our world-class infrastructure.
            </p>
          </div>
          
          <div className="grid grid-4 animate-fade-in">
            <div className="card text-center" style={{ padding: '2rem 1.5rem', borderTop: '4px solid var(--primary-color)' }}>
              <GraduationCap size={40} color="var(--primary-color)" style={{ margin: '0 auto 1.5rem' }} />
              <h4 style={{ color: 'var(--secondary-color)', fontSize: '1.1rem' }}>Certified Professionals</h4>
              <p style={{ color: '#666', fontSize: '0.9rem', marginTop: '1rem' }}>Team of Certified Nexgen Professionals for Imparting Training's</p>
            </div>
            <div className="card text-center" style={{ padding: '2rem 1.5rem', borderTop: '4px solid var(--primary-color)' }}>
              <Monitor size={40} color="var(--primary-color)" style={{ margin: '0 auto 1.5rem' }} />
              <h4 style={{ color: 'var(--secondary-color)', fontSize: '1.1rem' }}>World Class Infrastructure</h4>
              <p style={{ color: '#666', fontSize: '0.9rem', marginTop: '1rem' }}>Equipped with HP Workstations for high-performance computing</p>
            </div>
            <div className="card text-center" style={{ padding: '2rem 1.5rem', borderTop: '4px solid var(--primary-color)' }}>
              <Building2 size={40} color="var(--primary-color)" style={{ margin: '0 auto 1.5rem' }} />
              <h4 style={{ color: 'var(--secondary-color)', fontSize: '1.1rem' }}>Flexible Training Modes</h4>
              <p style={{ color: '#666', fontSize: '0.9rem', marginTop: '1rem' }}>Capability to provide Onsite, Online and In-house trainings</p>
            </div>
            <div className="card text-center" style={{ padding: '2rem 1.5rem', borderTop: '4px solid var(--primary-color)' }}>
              <ServerCog size={40} color="var(--primary-color)" style={{ margin: '0 auto 1.5rem' }} />
              <h4 style={{ color: 'var(--secondary-color)', fontSize: '1.1rem' }}>Engineering Consultancy</h4>
              <p style={{ color: '#666', fontSize: '0.9rem', marginTop: '1rem' }}>Providing Engineering Consultancy on Product Design & Manufacturing</p>
            </div>
          </div>
        </div>
      </section>

      {/* Industrial & CAE Solutions Split */}
      <section className="section bg-light">
        <div className="container">
          <div className="grid grid-2">
            {/* Industrial Services */}
            <div style={{ background: '#fff', padding: '3rem', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
              <h3 className="mb-4" style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Factory color="var(--primary-color)" size={32} />
                Industrial Services
              </h3>
              <p style={{ color: '#555', marginBottom: '1.5rem' }}>We provide industrial services for Designing & Manufacturing in multiple domains:</p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {['Agricultural Machine', 'Dies of Injection Moulding', 'Forging', 'Casting Patterns', 'Sheet Metal'].map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.05rem', color: 'var(--secondary-color)', fontWeight: 500 }}>
                    <CheckCircle2 color="var(--primary-color)" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* CAE Solutions */}
            <div style={{ background: '#fff', padding: '3rem', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.03)' }}>
              <h3 className="mb-4" style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Zap color="var(--primary-color)" size={32} />
                CAE Solutions
              </h3>
              <p style={{ color: '#555', marginBottom: '1.5rem' }}>Comprehensive Manufacturing Simulations to validate your designs:</p>
              <div className="grid grid-2" style={{ gap: '1rem' }}>
                {['Forging Simulation', 'Casting Simulation', 'Plastic Simulation', 'Flow Simulation', 'Drop Testing Simulation', 'Motion Simulation', 'Product Rendering'].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--gray-bg)', padding: '0.75rem', borderRadius: '6px', fontSize: '0.95rem' }}>
                    <span style={{ color: 'var(--primary-color)', fontWeight: 800, opacity: 0.8 }}>{i + 1}.</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Solutions - CNC & VMC */}
      <section className="section" style={{ backgroundImage: 'linear-gradient(rgba(20,33,61,0.95), rgba(20,33,61,0.95)), url(/images/bg/testimonial_bg.jpg)', backgroundAttachment: 'fixed', color: '#fff' }}>
        <div className="container">
          <div className="section-title">
            <h2 style={{ color: '#fff' }}>Manufacturing <span style={{ color: 'var(--primary-color)' }}>Solutions</span></h2>
            <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.15rem', opacity: 0.9 }}>
              Precision in Every Cut, Excellence in Every Piece! 🛠️ Looking for top-notch CNC & VMC Job Work services that ensure quality, precision, and reliability? Look no further!
            </p>
          </div>

          <div className="grid grid-2 mb-5">
            <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '2.5rem', borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
              <h3 style={{ color: 'var(--primary-color)', fontSize: '1.6rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Settings /> CNC Machining
              </h3>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.7, opacity: 0.9 }}>
                Our state-of-the-art CNC machines guarantee unmatched precision and accuracy for your parts and components.
              </p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '2.5rem', borderRadius: '12px', backdropFilter: 'blur(10px)' }}>
              <h3 style={{ color: 'var(--primary-color)', fontSize: '1.6rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <ServerCog /> VMC Machining
              </h3>
              <p style={{ fontSize: '1.05rem', lineHeight: 1.7, opacity: 0.9 }}>
                With Vertical Machining Centers, we offer high-speed, efficient, and versatile machining for your projects.
              </p>
            </div>
          </div>

          <h3 className="text-center mb-4" style={{ fontSize: '2rem' }}>What Sets Us <span style={{ color: 'var(--primary-color)' }}>Apart?</span></h3>
          <div className="grid grid-4 mb-5">
            <div className="card" style={{ background: 'rgba(255,255,255,0.05)', border: 'none', padding: '1.5rem' }}>
              <ShieldCheck color="var(--primary-color)" size={32} style={{ marginBottom: '1rem' }} />
              <h4 style={{ color: '#fff' }}>Expertise</h4>
              <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>Team of seasoned professionals brings years of experience ensuring your projects are in safe hands.</p>
            </div>
            <div className="card" style={{ background: 'rgba(255,255,255,0.05)', border: 'none', padding: '1.5rem' }}>
              <Zap color="var(--primary-color)" size={32} style={{ marginBottom: '1rem' }} />
              <h4 style={{ color: '#fff' }}>Cutting-Edge Tech</h4>
              <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>We invest in the latest CNC and VMC technology to deliver exceptional results regardless of complexity.</p>
            </div>
            <div className="card" style={{ background: 'rgba(255,255,255,0.05)', border: 'none', padding: '1.5rem' }}>
              <CheckCircle2 color="var(--primary-color)" size={32} style={{ marginBottom: '1rem' }} />
              <h4 style={{ color: '#fff' }}>Quality Assurance</h4>
              <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>Every product undergoes rigorous quality checks, assuring you of flawless components every time.</p>
            </div>
            <div className="card" style={{ background: 'rgba(255,255,255,0.05)', border: 'none', padding: '1.5rem' }}>
              <Clock color="var(--primary-color)" size={32} style={{ marginBottom: '1rem' }} />
              <h4 style={{ color: '#fff' }}>Timely Delivery</h4>
              <p style={{ opacity: 0.8, fontSize: '0.9rem' }}>We understand the value of time. You can count on us for on-time project completion.</p>
            </div>
          </div>

          <div style={{ background: 'var(--primary-color)', color: 'var(--dark-bg)', padding: '2rem', borderRadius: '12px', textAlign: 'center' }}>
            <h4 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--dark-bg)' }}>Your Vision, Our Precision</h4>
            <p style={{ fontSize: '1.1rem', marginBottom: '0' }}>
              We turn your design ideas into reality. Serving diverse industries: <strong>Automotive • Aerospace • Medical • Electronics • Defense • Industrial</strong>. Share your project requirements, and we'll make it happen!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
