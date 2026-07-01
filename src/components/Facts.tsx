import React, { useState, useEffect } from 'react';
import { Folder, Briefcase, Percent, TrendingUp } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const facts = [
  { id: 1, number: 782, label: 'Project Complete', suffix: '+', Icon: Folder },
  { id: 2, number: 500, label: 'Client Worked With', suffix: '+', Icon: Briefcase },
  { id: 3, number: 100, label: 'Satisfaction Rate', suffix: '%', Icon: Percent },
  { id: 4, number: 15, label: 'Years of Experience', suffix: '+', Icon: TrendingUp }
];

const Counter = ({ end, suffix, start }: { end: number, suffix: string, start: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let current = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      current += increment;
      if (current > end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(current));
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [end, start]);

  return <span>{count}{suffix}</span>;
};

const Facts: React.FC = () => {
  const [ref, isInView] = useInView<HTMLElement>({ threshold: 0.3 });

  return (
    <section ref={ref} className="section" style={{ backgroundColor: 'var(--primary-color)', color: 'var(--dark-bg)' }}>
      <div className="container">
        <div className="grid grid-4" style={{ textAlign: 'center' }}>
          {facts.map((fact) => (
            <div key={fact.id} className="fact-block" style={{ padding: '2rem 1rem' }}>
              <fact.Icon size={40} style={{ marginBottom: '1rem', opacity: 0.8 }} />
              <h1 style={{ fontSize: '3rem', margin: 0, color: 'var(--dark-bg)' }}>
                <Counter end={fact.number} suffix={fact.suffix} start={isInView} />
              </h1>
              <p style={{ fontWeight: 600, fontSize: '1.1rem', marginTop: '0.5rem', textTransform: 'uppercase' }}>
                {fact.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facts;
