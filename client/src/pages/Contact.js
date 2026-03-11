import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaWhatsapp } from 'react-icons/fa';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({ type: 'success', message: data.message });
        setForm({ name: '', email: '', phone: '', company: '', subject: '', message: '' });
      } else {
        setStatus({ type: 'error', message: data.message });
      }
    } catch {
      setStatus({ type: 'error', message: 'Failed to send message. Please try again.' });
    }
    setLoading(false);
  };

  return (
    <div className="contact-page">
      <div className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in touch for quotes, inquiries, and technical support</p>
        </div>
      </div>

      <section>
        <div className="container">
          <div className="contact-layout">
            {/* Contact Info */}
            <div className="contact-info">
              <h2>Get In Touch</h2>
              <p className="info-intro">
                Send us your drawings or requirements and we'll get back to you with a quote within 24 hours.
              </p>

              <div className="info-cards">
                <div className="info-card">
                  <FaMapMarkerAlt />
                  <div>
                    <strong>Address</strong>
                    <span>Industrial Area, Pune, Maharashtra - 411019</span>
                  </div>
                </div>
                <div className="info-card">
                  <FaPhone />
                  <div>
                    <strong>Phone</strong>
                    <a href="tel:+919876543210">+91 98765 43210</a>
                  </div>
                </div>
                <div className="info-card">
                  <FaWhatsapp />
                  <div>
                    <strong>WhatsApp</strong>
                    <a href="https://wa.me/919876543210">+91 98765 43210</a>
                  </div>
                </div>
                <div className="info-card">
                  <FaEnvelope />
                  <div>
                    <strong>Email</strong>
                    <a href="mailto:info@tejaswiengineering.com">info@tejaswiengineering.com</a>
                  </div>
                </div>
                <div className="info-card">
                  <FaClock />
                  <div>
                    <strong>Working Hours</strong>
                    <span>Mon - Sat: 9:00 AM – 6:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-wrap">
              <h2>Send an Enquiry</h2>
              {status && (
                <div className={`alert ${status.type}`}>{status.message}</div>
              )}
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div className="form-group">
                    <label>Company</label>
                    <input
                      type="text"
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Company Name"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <select name="subject" value={form.subject} onChange={handleChange}>
                    <option value="">Select Subject</option>
                    <option>Product Inquiry</option>
                    <option>Request for Quote</option>
                    <option>Custom Component</option>
                    <option>Quality / Certification</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your requirement, quantity, material, drawing details..."
                    rows={5}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
