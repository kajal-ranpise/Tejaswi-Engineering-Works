import React, { useEffect, useState } from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import './Products.css';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products')
      .then(r => r.json())
      .then(data => { setProducts(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="products-page">
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1>Our Products</h1>
          <p>Precision-engineered components manufactured to IS, DIN and ISO standards</p>
        </div>
      </div>

      <div className="container" style={{ padding: '60px 20px' }}>
        {loading ? (
          <div className="loading">Loading products...</div>
        ) : (
          <div className="products-layout">
            {/* Product List */}
            <div className="products-list">
              {products.map(p => (
                <div
                  key={p.id}
                  className={`product-item ${selected?.id === p.id ? 'active' : ''}`}
                  onClick={() => setSelected(selected?.id === p.id ? null : p)}
                >
                  <div className="product-item-header">
                    <h3>{p.name}</h3>
                    <span className="product-category">{p.category}</span>
                  </div>
                  <p>{p.description}</p>

                  {selected?.id === p.id && (
                    <div className="product-detail">
                      <div className="detail-grid">
                        <div>
                          <h4>Sub-categories</h4>
                          <ul>
                            {p.subcategories.map(s => (
                              <li key={s}><FaCheckCircle /> {s}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4>Materials Available</h4>
                          <ul>
                            {p.materials.map(m => (
                              <li key={m}><FaCheckCircle /> {m}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4>Standards</h4>
                          <ul>
                            {p.standards.map(s => (
                              <li key={s}><FaCheckCircle /> {s}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <a href="/contact" className="btn btn-primary" style={{ marginTop: '20px', display: 'inline-block' }}>
                        Enquire Now
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Sidebar */}
            <aside className="products-sidebar">
              <div className="sidebar-card">
                <h4>Request a Quote</h4>
                <p>Send us your drawings or specifications and get a competitive quote within 24 hours.</p>
                <a href="/contact" className="btn btn-primary" style={{ width: '100%', textAlign: 'center' }}>
                  Get Quote
                </a>
              </div>
              <div className="sidebar-card">
                <h4>Quality Standards</h4>
                <ul className="std-list">
                  <li><FaCheckCircle /> ISO 9001:2015</li>
                  <li><FaCheckCircle /> IATF 16949</li>
                  <li><FaCheckCircle /> IS / DIN / ISO</li>
                  <li><FaCheckCircle /> PPAP Available</li>
                </ul>
              </div>
              <div className="sidebar-card">
                <h4>Contact Us</h4>
                <p><strong>Phone:</strong> +91 98765 43210</p>
                <p><strong>Email:</strong> info@tejaswiengineering.com</p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
