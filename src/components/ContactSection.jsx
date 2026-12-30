import React, { useEffect, useState } from 'react';
import {
  Mail,
  MessageCircle,
  Instagram,
  Facebook,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ContactSection() {
  const { submitInquiry, contactSeed } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState('Custom Order Inquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!contactSeed?.nonce) return;
    if (contactSeed.subject) setInquiryType(contactSeed.subject);
    if (contactSeed.reference) {
      setMessage(`Hello ZEESHAN, I would like to inquire regarding: ${contactSeed.reference}.`);
    }
  }, [contactSeed]);

  const handleSubmit = (e) => {
    e.preventDefault();
    submitInquiry({ name, email, phone, inquiryType, message });
    setSent(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section
      className="section section-charcoal"
      id="contact"
      style={{ borderTop: '1px solid rgba(200,169,107,0.16)' }}
    >
      <div className="container">
        <div className="section-header centered">
          <span className="eyebrow eyebrow-center">Private Concierge</span>
          <h2>Connect With ZEESHAN</h2>
          <p>
            Whether you are commissioning a bespoke velvet coat, requesting a similar design from
            our sold-out archive, or booking a private fitting, our atelier is at your service.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.85rem',
                fontWeight: 400,
                marginBottom: 8,
              }}
            >
              Direct Atelier Channels
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: 18 }}>
              Speak directly with our bespoke tailoring specialists.
            </p>

            <div className="contact-channel">
              <div className="channel-icon">
                <Mail size={18} />
              </div>
              <div>
                <div className="channel-label">Business Email</div>
                <a href="mailto:atelier@zeeshanluxury.com" className="channel-val">
                  atelier@zeeshanluxury.com
                </a>
              </div>
            </div>

            <div className="contact-channel">
              <div className="channel-icon">
                <MessageCircle size={18} />
              </div>
              <div>
                <div className="channel-label">WhatsApp Concierge</div>
                <a
                  href="https://wa.me/923114746202"
                  target="_blank"
                  rel="noreferrer"
                  className="channel-val"
                >
                  0311-4746202 (+92 311 4746202)
                </a>
              </div>
            </div>

            <div className="contact-channel">
              <div className="channel-icon">
                <Clock size={18} />
              </div>
              <div>
                <div className="channel-label">Consultation Hours</div>
                <div className="channel-val">Mon – Sat · 11:00 AM – 9:00 PM</div>
              </div>
            </div>

            <div className="contact-channel">
              <div className="channel-icon">
                <MapPin size={18} />
              </div>
              <div>
                <div className="channel-label">Global Atelier Service</div>
                <div className="channel-val">Worldwide Private Courier &amp; Fittings</div>
              </div>
            </div>

            <a
              href="https://wa.me/923114746202?text=Hello%20ZEESHAN%20Atelier%2C%20I%20would%20like%20to%20inquire%20about%20a%20luxury%20winter%20coat."
              target="_blank"
              rel="noreferrer"
              className="whatsapp-btn"
            >
              <MessageCircle size={17} /> Chat on WhatsApp
            </a>

            <div className="social-row">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="social-link-btn"
              >
                <Instagram size={15} /> Instagram
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="social-link-btn"
              >
                <Facebook size={15} /> Facebook
              </a>
            </div>
          </div>

          <form
            className="bespoke-form"
            style={{ gap: 20 }}
            onSubmit={handleSubmit}
          >
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.85rem',
                  fontWeight: 400,
                  marginBottom: 4,
                }}
              >
                Send an Inquiry
              </h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                Select your inquiry type below and our concierge will respond promptly.
              </p>
            </div>

            {sent && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '13px 16px',
                  background: 'rgba(34, 120, 82, 0.22)',
                  border: '1px solid rgba(64, 179, 126, 0.45)',
                  color: '#a8edd0',
                  fontSize: '0.8rem',
                }}
              >
                <CheckCircle2 size={16} /> Your message has been sent to the ZEESHAN Concierge.
              </div>
            )}

            <div className="option-grid-2">
              <div className="field-group">
                <label className="field-label">Your Name *</label>
                <input
                  type="text"
                  required
                  className="field-input"
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="field-group">
                <label className="field-label">Email Address *</label>
                <input
                  type="email"
                  required
                  className="field-input"
                  placeholder="you@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="option-grid-2">
              <div className="field-group">
                <label className="field-label">Phone / WhatsApp</label>
                <input
                  type="tel"
                  className="field-input"
                  placeholder="+92 300 0000000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div className="field-group">
                <label className="field-label">Inquiry Type</label>
                <select
                  className="field-select"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                >
                  <option value="Custom Order Inquiry">Custom Order Inquiry</option>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Sold-Out Archive Request">Sold-Out Archive Request</option>
                  <option value="Private Fitting Appointment">Private Fitting Appointment</option>
                </select>
              </div>
            </div>

            <div className="field-group">
              <label className="field-label">Message *</label>
              <textarea
                required
                className="field-textarea"
                style={{ minHeight: 130 }}
                placeholder="Tell us about your preferred coat style, event date, or custom order requirements..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-gold" style={{ width: '100%' }}>
              <Send size={15} /> Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
