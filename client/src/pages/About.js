import React from 'react';
import { FaCheckCircle, FaAward, FaIndustry, FaUsers } from 'react-icons/fa';
import './About.css';

export default function About() {
  const team = [
    { name: 'Mr. Rajesh Sharma', role: 'Founder & Managing Director', exp: '25+ years in precision engineering' },
    { name: 'Mr. Sunil Patil', role: 'Production Head', exp: 'CNC & VMC specialist, 18 years experience' },
    { name: 'Ms. Priya Kulkarni', role: 'Quality Manager', exp: 'IATF 16949 certified, 12 years experience' },
    { name: 'Mr. Amol Desai', role: 'Design Engineer', exp: 'CAD/CAM expert, fixture design specialist' },
  ];

  const milestones = [
    { year: '2005', event: 'Founded in Pune as a small precision machining unit' },
    { year: '2009', event: 'ISO 9001:2008 certification achieved' },
    { year: '2013', event: 'Expanded to 5000 sq.ft. facility with CNC machines' },
    { year: '2017', event: 'IATF 16949 certification for automotive sector' },
    { year: '2020', event: 'Launched rotary table and fixture manufacturing division' },
    { year: '2023', event: 'Upgraded to ISO 9001:2015, 200+ active clients' },
  ];

  return (
    <div className="about-page">
      <div className="page-header">
        <div className="container">
          <h1>About Us</h1>
          <p>Trusted precision engineering partner since 2005</p>
        </div>
      </div>

      {/* About Section */}
      <section>
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <h2>Tejaswi Engineering Works</h2>
              <div className="accent-line" />
              <p>
                Tejaswi Engineering Works is a leading manufacturer and supplier of precision-engineered components
                based in Pune, Maharashtra. Founded in 2005, we have grown into a trusted name in the mechanical
                engineering industry, serving clients across automotive, aerospace, and general industrial sectors.
              </p>
              <p>
                Our state-of-the-art CNC machining facility, combined with a highly skilled workforce of 50+
                engineers and machinists, enables us to deliver components with tolerances as tight as ±0.005mm.
                We specialize in fasteners, fixtures, rotary tables, dowel pins, and custom precision components.
              </p>
              <p>
                With ISO 9001:2015 and IATF 16949 certifications, we maintain the highest quality standards at
                every stage — from raw material procurement to final inspection and dispatch.
              </p>
              <div className="about-highlights">
                {[
                  'ISO 9001:2015 & IATF 16949 Certified',
                  '50+ Skilled Engineers & Machinists',
                  '5000 sq.ft. CNC Machining Facility',
                  'Tolerances up to ±0.005mm',
                ].map(h => (
                  <div key={h} className="highlight-item">
                    <FaCheckCircle />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="about-stats">
              {[
                { icon: <FaAward />, value: 'ISO 9001:2015', label: 'Certified' },
                { icon: <FaIndustry />, value: '18+', label: 'Years Experience' },
                { icon: <FaUsers />, value: '200+', label: 'Clients Served' },
                { icon: <FaCheckCircle />, value: '500+', label: 'Products' },
              ].map(s => (
                <div key={s.label} className="about-stat-card">
                  <div className="stat-icon">{s.icon}</div>
                  <div className="stat-val">{s.value}</div>
                  <div className="stat-lbl">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="milestones">
        <div className="container">
          <div className="section-title">
            <h2>Our Journey</h2>
            <div className="underline" />
          </div>
          <div className="timeline">
            {milestones.map((m, i) => (
              <div key={m.year} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-content">
                  <div className="timeline-year">{m.year}</div>
                  <p>{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-section">
        <div className="container">
          <div className="section-title">
            <h2>Our Team</h2>
            <div className="underline" />
            <p>Experienced engineers and machinists dedicated to precision</p>
          </div>
          <div className="team-grid">
            {team.map(member => (
              <div key={member.name} className="team-card">
                <div className="team-avatar">{member.name.charAt(member.name.indexOf(' ') + 1)}</div>
                <h3>{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p className="team-exp">{member.exp}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="clients-section">
        <div className="container">
          <div className="section-title">
            <h2>Our Clients</h2>
            <div className="underline" />
          </div>
          <div className="clients-grid">
            {['Tata Motors', 'Bajaj Auto', 'Thermax', 'Forbes Marshall', 'Cummins India', 'Kirloskar Brothers', 'Alfa Laval', 'SKF India'].map(c => (
              <div key={c} className="client-logo">{c}</div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
