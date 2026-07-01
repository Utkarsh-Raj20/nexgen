import React, { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { products } from '../data/products';
import Breadcrumb from '../components/Breadcrumb';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const product = products.find(p => p.id === productId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [productId]);

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  // Fetch up to 3 related products under the same category
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'fdm3dprinter': return 'badge-fdm';
      case 'dlp3dprinter': return 'badge-dlp';
      case '3dscanner': return 'badge-scanner';
      case '3dfilament': return 'badge-filament';
      default: return '';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'fdm3dprinter': return 'FDM';
      case 'dlp3dprinter': return 'DLP/Resin';
      case '3dscanner': return 'Scanner';
      case '3dfilament': return 'Filament';
      default: return '';
    }
  };

  return (
    <div className="page-transition">
      <div className="page-header" style={{ padding: '120px 0 60px' }}>
        <div className="container">
          <Breadcrumb items={[
            { label: 'Home', to: '/' },
            { label: 'Products', to: '/products' },
            { label: product.name }
          ]} />
        </div>
      </div>
      
      <section className="section">
        <div className="container">
          <div className="section-title" style={{ textAlign: 'left', marginBottom: '2.5rem' }}>
            <h2 style={{ fontSize: '2.8rem', margin: 0, textTransform: 'uppercase' }}>
              {product.name}
            </h2>
          </div>
          
          <div className="grid grid-2 mb-5" style={{ alignItems: 'center' }}>
            <div>
              <p className="mb-4" style={{ fontSize: '1.15rem', color: '#555', lineHeight: 1.8 }}>
                {product.longDescription}
              </p>
              
              <div style={{ 
                background: 'var(--gray-bg)', 
                padding: '2rem', 
                borderRadius: '8px', 
                borderLeft: '4px solid var(--primary-color)', 
                marginBottom: '2rem',
                boxShadow: '0 8px 24px rgba(0,0,0,0.02)'
              }}>
                <h4 style={{ color: 'var(--secondary-color)', fontSize: '1.2rem', marginBottom: '0.5rem' }}>
                  {product.tagline}
                </h4>
                <p style={{ margin: '0 0 1.5rem', color: '#666', fontSize: '1rem' }}>
                  {product.description}
                </p>
                <Link to="/contact" className="btn btn-primary">
                  Inquire Now <ArrowRight size={18} />
                </Link>
              </div>
            </div>
            
            {/* Product Image Spotlight Wrapper */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center', 
              padding: '3rem 2rem', 
              background: '#fff', 
              borderRadius: '12px',
              border: '1px solid #f0f0f0',
              boxShadow: '0 15px 40px rgba(0,0,0,0.04)',
              position: 'relative'
            }}>
              <span className={`product-badge ${getCategoryBadgeClass(product.category)}`} style={{ top: '1.5rem', right: '1.5rem' }}>
                {getCategoryLabel(product.category)}
              </span>
              <img 
                src={`/${product.image}`} 
                alt={product.name} 
                style={{ 
                  maxWidth: '85%', 
                  maxHeight: '400px', 
                  objectFit: 'contain',
                  transition: 'transform 0.4s ease'
                }} 
                className="animate-fade-in product-detail-img"
              />
            </div>
          </div>
          
          {/* Benefits Grid */}
          {product.benefits && product.benefits.length > 0 && (
            <div className="mb-5" style={{ paddingTop: '2rem' }}>
              <h3 className="mb-4" style={{ fontSize: '2rem', textTransform: 'uppercase' }}>
                Key <span style={{ color: 'var(--primary-color)' }}>Benefits</span>
              </h3>
              <div className="grid grid-3">
                {product.benefits.map((benefit, idx) => (
                  <div key={idx} style={{ 
                    padding: '2.5rem 2rem', 
                    background: 'var(--gray-bg)', 
                    borderRadius: '8px', 
                    boxShadow: '0 5px 20px rgba(0,0,0,0.02)',
                    border: '1px solid #f0f0f0',
                    transition: 'var(--transition)'
                  }}
                  className="benefit-card">
                    <h4 className="mb-2" style={{ color: 'var(--secondary-color)', fontSize: '1.25rem' }}>{benefit.title}</h4>
                    <p style={{ color: '#666', fontSize: '0.95rem', lineHeight: 1.6 }}>{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Specifications Key Points */}
          {product.keyPoints && product.keyPoints.length > 0 && (
            <div className="mb-5" style={{ paddingTop: '2rem' }}>
              <h3 className="mb-4" style={{ fontSize: '2rem', textTransform: 'uppercase' }}>
                Technical <span style={{ color: 'var(--primary-color)' }}>Specifications</span>
              </h3>
              <div className="grid grid-3">
                {product.keyPoints.map((point, idx) => (
                  <div key={idx} style={{ 
                    padding: '2rem', 
                    border: '1px solid #eee', 
                    borderRadius: '8px',
                    background: '#fff',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.02)'
                  }}>
                    <h4 className="mb-3" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', color: 'var(--secondary-color)' }}>
                      <CheckCircle2 color="var(--primary-color)" size={20} style={{ flexShrink: 0 }} />
                      {point.title}
                    </h4>
                    <ul style={{ paddingLeft: '1.5rem', margin: 0 }}>
                      {point.details.map((detail, dIdx) => (
                        <li key={dIdx} style={{ listStyle: 'disc', color: '#666', marginBottom: '0.5rem', fontSize: '0.95rem', lineHeight: 1.5 }}>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related Products Section */}
          {relatedProducts.length > 0 && (
            <div style={{ marginTop: '5rem', paddingTop: '3rem', borderTop: '1px solid #eee' }}>
              <h3 className="mb-4" style={{ fontSize: '2rem', textTransform: 'uppercase' }}>
                Related <span style={{ color: 'var(--primary-color)' }}>Products</span>
              </h3>
              <div className="grid grid-3">
                {relatedProducts.map(relProduct => (
                  <div key={relProduct.id} className="card product-card">
                    <span className={`product-badge ${getCategoryBadgeClass(relProduct.category)}`}>
                      {getCategoryLabel(relProduct.category)}
                    </span>
                    
                    <Link to={`/products/${relProduct.id}`} className="card-img-wrap product-card-img" style={{ background: 'transparent', padding: '2rem 1rem 0' }}>
                      <img src={`/${relProduct.image}`} alt={relProduct.name} style={{ maxHeight: '220px' }} />
                    </Link>
                    
                    <div className="card-content product-card-content" style={{ marginTop: 'auto', padding: '1rem 1.5rem 1.5rem' }}>
                      <Link to={`/products/${relProduct.id}`} style={{ width: '100%' }}>
                        <h4 className="product-title-text" style={{ fontSize: '1.15rem' }}>
                          {relProduct.name}
                        </h4>
                      </Link>
                      <p className="product-card-desc" style={{ fontSize: '0.85rem' }}>{relProduct.tagline}</p>
                      <Link to={`/products/${relProduct.id}`} className="btn btn-outline btn-sm" style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}>
                        View Specs
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      <style>{`
        .product-detail-img:hover {
          transform: scale(1.05);
        }
      `}</style>
    </div>
  );
};

export default ProductDetail;
