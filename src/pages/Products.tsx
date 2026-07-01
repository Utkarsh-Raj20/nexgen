import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import Breadcrumb from '../components/Breadcrumb';

const categories = [
  { id: 'all', label: 'All Products' },
  { id: 'fdm3dprinter', label: 'FDM 3D Printer' },
  { id: 'dlp3dprinter', label: 'DLP 3D Printer' },
  { id: '3dscanner', label: '3D Scanner' },
  { id: '3dfilament', label: '3D Filament' }
];

const Products: React.FC = () => {
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredProducts = filter === 'all' ? products : products.filter(p => p.category === filter);

  const getProductCount = (catId: string) => {
    if (catId === 'all') return products.length;
    return products.filter(p => p.category === catId).length;
  };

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
      <div className="page-header">
        <div className="container">
          <h1>Our <span>Products</span></h1>
          <Breadcrumb items={[
            { label: 'Home', to: '/' },
            { label: 'Products' }
          ]} />
        </div>
      </div>
      
      <section className="section bg-light">
        <div className="container">
          {/* Pill Tabs Filter */}
          <div className="pill-tabs-container">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`pill-tab ${filter === cat.id ? 'active' : ''}`}
              >
                {cat.label}
                <span className="pill-badge">{getProductCount(cat.id)}</span>
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-4 animate-fade-in" key={filter}>
            {filteredProducts.map(product => (
              <div key={product.id} className="card product-card">
                {/* Floating Category Badge */}
                <span className={`product-badge ${getCategoryBadgeClass(product.category)}`}>
                  {getCategoryLabel(product.category)}
                </span>
                
                <Link to={`/products/${product.id}`} className="card-img-wrap product-card-img" style={{ background: 'transparent' }}>
                  <img src={`/${product.image}`} alt={product.name} />
                </Link>
                
                <div className="card-content product-card-content" style={{ marginTop: 'auto', padding: '1rem 1.5rem 1.5rem' }}>
                  <Link to={`/products/${product.id}`} style={{ width: '100%' }}>
                    <h4 className="product-title-text">
                      {product.name}
                    </h4>
                  </Link>
                  <p className="product-card-desc">{product.tagline}</p>
                  <Link to={`/products/${product.id}`} className="btn btn-outline btn-sm" style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}>
                    View Specs
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
