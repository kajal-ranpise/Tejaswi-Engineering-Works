import React, { useEffect, useState } from 'react';
import { FaCheckCircle, FaCog, FaTools, FaFire, FaSearch, FaSprayCan, FaHammer } from 'react-icons/fa';
import './Services.css';

const icons = [<FaCog />, <FaTools />, <FaFire />, <FaSearch />, <FaSprayCan />, <FaHammer />];

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetch('/api/services')
      .then(r => r.json())
      .then(setServices)
      .catch(() => {});
  }, []);

  return (
    <div className="services-page">
      <div className="page-header">
        <div className="container">
          <h1>Our Services</h1>
          <p>Comprehensive engineering services from design to final delivery</p>
        </div>
      </div>

      <section>
        <div className="container">
          <div className="section-title">
            <h2>What We Offer</h2>
            <div className="underline" />
            <p>End-to-end precision engineering services backed by decades of expertise</p>
          </div>

          <div className="services-grid">
            {services.map((s, i) => (
              <div key={s.id} className="service-block">
                <div className="service-icon">{icons[i] || <FaCog />}</div>
                <h3>{s.name}</h3>
                <p>{s.description}</p>
                <ul className="feature-list">
                  {s.features.map(f => (
                    <li key={f}><FaCheckCircle /> {f}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="process-section">
        <div className="container">
          <div className="section-title">
            <h2>Our Process</h2>
            <div className="underline" />
            <p>How we deliver precision components to your door</p>
          </div>
          <div className="process-steps">
            {[
              { step: '01', title: 'Enquiry & Drawing Review', desc: 'Share your drawings or specifications. Our engineers review feasibility and material requirements.' },
              { step: '02', title: 'Quotation & Approval', desc: 'We send a detailed quotation with lead time. Upon approval, purchase order is raised.' },
              { step: '03', title: 'Manufacturing', desc: 'Production begins on our CNC/VMC machines with in-process quality checks at every stage.' },
              { step: '04', title: 'Inspection & Dispatch', desc: 'Final CMM inspection and dimension reports. Components packed and dispatched on time.' },
            ].map(p => (
              <div key={p.step} className="process-step">
                <div className="step-number">{p.step}</div>
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
