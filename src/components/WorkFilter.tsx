import React, { useState } from 'react';

const works = [
  { id: 1, title: 'Boat Miniature', category: 'Product', img: 'work-1.jpg' },
  { id: 2, title: 'Custom Bolt', category: 'Component', img: 'work-2.jpg' },
  { id: 3, title: 'Custom Gear', category: 'Component', img: 'work-3.jpg' },
  { id: 4, title: 'Teeth Cast', category: 'Medical', img: 'work-4.jpg' },
  { id: 5, title: 'Green Figure', category: 'Figure', img: 'work-5.jpg' },
  { id: 6, title: 'Abstract Art', category: 'Product', img: 'work-6.jpg' }
];

const categories = ['All', 'Product', 'Medical', 'Figure', 'Component'];

const WorkFilter: React.FC = () => {
  const [filter, setFilter] = useState('All');

  const filteredWorks = filter === 'All' ? works : works.filter(w => w.category === filter);

  return (
    <section className="section bg-light" id="work">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h2 style={{ fontSize: '2.5rem', textTransform: 'uppercase', margin: 0 }}>
              Our <span style={{ color: 'var(--primary-color)' }}>Work</span>
            </h2>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '1rem',
                  fontWeight: 600,
                  color: filter === cat ? 'var(--primary-color)' : 'var(--secondary-color)',
                  cursor: 'pointer',
                  borderBottom: filter === cat ? '2px solid var(--primary-color)' : '2px solid transparent',
                  paddingBottom: '4px',
                  transition: 'var(--transition)'
                }}
              >
                {cat === 'All' ? 'All Prototypes' : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-3 animate-fade-in" key={filter}>
          {filteredWorks.map(work => (
            <div key={work.id} className="card" style={{ cursor: 'pointer' }}>
              <div className="card-img-wrap" style={{ padding: 0, aspectRatio: '4/3' }}>
                <img 
                  src={`/images/${work.img}`} 
                  alt={work.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                  opacity: 0,
                  transition: 'var(--transition)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '1.5rem',
                  color: '#fff'
                }} className="work-overlay">
                  <h3 style={{ color: '#fff', marginBottom: '0.25rem' }}>{work.title}</h3>
                  <p style={{ color: 'var(--primary-color)', margin: 0, fontSize: '0.9rem' }}>{work.category} Prototyping</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .card:hover .work-overlay { opacity: 1 !important; }
      `}</style>
    </section>
  );
};

export default WorkFilter;
