import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="footer-brand">
              <span className="brand-icon">T</span>
              <div>
                <div className="brand-name">Tejaswi Engineering Works</div>
                <div className="brand-tagline">Precision Engineering Solutions</div>
              </div>
            </div>
            <p className="footer-about">
              Trusted manufacturer of precision components — fasteners, fixtures, rotary tables, dowel pins and more. ISO 9001:2015 certified.
            </p>
            <div className="footer-social">
              <a href="https://facebook.com" aria-label="Facebook"><FaFacebook /></a>
              <a href="https://linkedin.com" aria-label="LinkedIn"><FaLinkedin /></a>
              <a href="https://wa.me/919876543210" aria-label="WhatsApp"><FaWhatsapp /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Products</h4>
            <ul>
              <li><Link to="/products">Fasteners</Link></li>
              <li><Link to="/products">Fixtures & Jigs</Link></li>
              <li><Link to="/products">Rotary Tables</Link></li>
              <li><Link to="/products">Dowel Pins</Link></li>
              <li><Link to="/products">Precision Components</Link></li>
              <li><Link to="/products">Tooling & Gauges</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul className="contact-list">
              <li>
                <FaMapMarkerAlt />
                <span>Industrial Area, Pune, Maharashtra - 411019</span>
              </li>
              <li>
                <FaPhone />
                <a href="tel:+919876543210">+91 98765 43210</a>
              </li>
              <li>
                <FaEnvelope />
                <a href="mailto:info@tejaswiengineering.com">info@tejaswiengineering.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Tejaswi Engineering Works. All rights reserved.</p>
          <p>ISO 9001:2015 Certified | IATF 16949 Compliant</p>
        </div>
      </div>
    </footer>
  );
}
