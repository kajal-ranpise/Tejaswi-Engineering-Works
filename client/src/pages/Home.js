import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaCog, FaTools, FaAward, FaUsers, FaCheckCircle, FaArrowRight } from 'react-icons/fa';
import './Home.css';

const productCards = [
  {
    id: 1,
    name: 'Fasteners',
    desc: 'Hex bolts, nuts, screws, washers — IS/DIN standards in MS, SS & alloy steel.',
    icon: '🔩',
  },
  {
    id: 2,
    name: 'Fixtures & Jigs',
    desc: 'Custom machining fixtures for CNC, VMC, drilling, milling, and welding operations.',
    icon: '🔧',
  },
  {
    id: 3,
    name: 'Rotary Tables',
    desc: 'Precision worm-gear rotary tables for accurate CNC indexing and machining.',
    icon: '⚙️',
  },
  {
    id: 4,
    name: 'Dowel Pins',
    desc: 'Precision ground parallel & taper dowel pins for component alignment.',
    icon: '📍',
  },
  {
    id: 5,
    name: 'Precision Components',
    desc: 'CNC turned & milled parts to tight tolerances as per customer drawings.',
    icon: '🏭',
  },
  {
    id: 6,
    name: 'Tooling & Gauges',
    desc: 'Go/No-Go gauges, thread gauges, and special cutting tools for QC.',
    icon: '📏',
  },
];

const stats = [
  { value: '18+', label: 'Years Experience' },
  { value: '500+', label: 'Products Delivered' },
  { value: '200+', label: 'Happy Clients' },
  { value: '99%', label: 'Quality Rate' },
];

export default function Home() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch('/api/services')
      .then(r => r.json())
      .then(data => setServices(data.slice(0, 3)))
      .catch(() => {});
  }, []);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <p className="hero-badge">ISO 9001:2015 Certified</p>
          <h1>Precision Engineering<br />You Can Rely On</h1>
          <p className="hero-sub">
            Manufacturers of fasteners, fixtures, rotary tables, dowel pins &amp; precision components.<br />
            Serving automotive, aerospace, and industrial sectors since 2005.
          </p>
          <div className="hero-btns">
            <Link to="/products" className="btn btn-primary">View Products</Link>
            <Link to="/contact" className="btn btn-outline">Get a Quote</Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-bar">
        <div className="container stats-grid">
          {stats.map(s => (
            <div key={s.label} className="stat-item">
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="products-preview">
        <div className="container">
          <div className="section-title">
            <h2>Our Products</h2>
            <div className="underline" />
            <p>High-quality precision components manufactured to international standards</p>
          </div>
          <div className="products-grid">
            {productCards.map(p => (
              <div key={p.id} className="product-card">
                <div className="product-icon">{p.icon}</div>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <Link to="/products" className="card-link">
                  Learn More <FaArrowRight />
                </Link>
              </div>
            ))}
          </div>
          <div className="center-btn">
            <Link to="/products" className="btn btn-secondary">View All Products</Link>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="why-us">
        <div className="container">
          <div className="why-grid">
            <div className="why-text">
              <div className="section-title" style={{ textAlign: 'left' }}>
                <h2>Why Choose Tejaswi Engineering?</h2>
                <div className="underline" style={{ margin: '12px 0 16px' }} />
              </div>
              <ul className="why-list">
                {[
                  'ISO 9001:2015 certified quality management',
                  'State-of-the-art CNC machining facility',
                  'Tolerances up to ±0.005mm',
                  'In-house heat treatment & surface finishing',
                  'On-time delivery with PPAP documentation',
                  'Serving 200+ clients across India',
                ].map(item => (
                  <li key={item}>
                    <FaCheckCircle className="check-icon" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/about" className="btn btn-primary" style={{ marginTop: '24px' }}>
                About Us
              </Link>
            </div>
            <div className="why-cards">
              {[
                { icon: <FaAward />, title: 'ISO Certified', desc: 'ISO 9001:2015 & IATF 16949 certified for consistent quality' },
                { icon: <FaCog />, title: 'CNC Precision', desc: 'Advanced CNC machining for complex geometries' },
                { icon: <FaTools />, title: 'Custom Solutions', desc: 'Tailored fixtures and components to your drawings' },
                { icon: <FaUsers />, title: 'Expert Team', desc: '50+ skilled engineers and machinists on staff' },
              ].map(card => (
                <div key={card.title} className="why-card">
                  <div className="why-card-icon">{card.icon}</div>
                  <h4>{card.title}</h4>
                  <p>{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      {services.length > 0 && (
        <section className="services-preview">
          <div className="container">
            <div className="section-title">
              <h2>Our Services</h2>
              <div className="underline" />
              <p>End-to-end engineering services from design to delivery</p>
            </div>
            <div className="services-grid">
              {services.map(s => (
                <div key={s.id} className="service-card">
                  <h3>{s.name}</h3>
                  <p>{s.description}</p>
                  <ul>
                    {s.features.slice(0, 3).map(f => (
                      <li key={f}><FaCheckCircle /> {f}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="center-btn">
              <Link to="/services" className="btn btn-secondary">All Services</Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="cta">
        <div className="container cta-inner">
          <h2>Ready to work with us?</h2>
          <p>Send us your drawings and get a competitive quote within 24 hours.</p>
          <Link to="/contact" className="btn btn-primary">Request a Quote</Link>
        </div>
      </section>
    </div>
  );
}
