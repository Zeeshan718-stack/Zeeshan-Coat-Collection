import React from 'react';
import { Instagram, Facebook, MessageCircle, Mail } from 'lucide-react';
import BrandMark from './BrandMark';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const { setIsAdminOpen, setIsCartOpen } = useStore();

  const scrollTo = (id) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <BrandMark subtitle="PREMIUM WINTER WEAR" onClick={() => scrollTo('top')} />
            <p
              style={{
                fontSize: '0.78rem',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--cream)',
                marginTop: 18,
              }}
            >
              ZEESHAN — Premium Winter Wear
            </p>
            <p className="footer-tagline">
              “Your Style. Your Identity. Your ZEESHAN.”
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="Instagram"
              >
                <Instagram size={15} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="Facebook"
              >
                <Facebook size={15} />
              </a>
              <a
                href="https://wa.me/923114746202"
                target="_blank"
                rel="noreferrer"
                className="icon-btn"
                aria-label="WhatsApp"
              >
                <MessageCircle size={15} />
              </a>
              <a
                href="mailto:atelier@zeeshanluxury.com"
                className="icon-btn"
                aria-label="Email"
              >
                <Mail size={15} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Navigation</h4>
            <ul className="footer-links">
              <li>
                <button onClick={() => scrollTo('top')}>Home</button>
              </li>
              <li>
                <button onClick={() => scrollTo('#collection')}>Collection Gallery</button>
              </li>
              <li>
                <button onClick={() => scrollTo('#archive')}>Exclusive Sold-Out</button>
              </li>
              <li>
                <button onClick={() => scrollTo('#customize')}>Customize Your Coat</button>
              </li>
              <li>
                <button onClick={() => scrollTo('#about')}>About ZEESHAN</button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Client Care</h4>
            <ul className="footer-links">
              <li>
                <button onClick={() => setIsCartOpen(true)}>Shopping Bag</button>
              </li>
              <li>
                <button onClick={() => scrollTo('#contact')}>Private Consultations</button>
              </li>
              <li>
                <button onClick={() => scrollTo('#customize')}>Custom Measurements</button>
              </li>
              <li>
                <button onClick={() => setIsAdminOpen(true)}>Product Management</button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-links">
              <li>
                <a href="mailto:atelier@zeeshanluxury.com">atelier@zeeshanluxury.com</a>
              </li>
              <li>
                <a href="https://wa.me/923114746202" target="_blank" rel="noreferrer">
                  WhatsApp: 0311-4746202
                </a>
              </li>
              <li style={{ fontSize: '0.78rem', color: 'var(--subtle)', paddingTop: 4 }}>
                Mon – Sat · 11:00 AM – 9:00 PM
              </li>
              <li style={{ fontSize: '0.78rem', color: 'var(--subtle)' }}>
                Worldwide Private Shipping Available
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            paddingTop: 22,
            paddingBottom: 6,
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px 14px',
            justifyContent: 'center',
            fontSize: '0.64rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: 'rgba(147, 137, 122, 0.72)',
            borderBottom: '1px solid rgba(244, 238, 227, 0.05)',
          }}
        >
          <span>Men&apos;s Winter Dress Coats</span>
          <span>·</span>
          <span>Luxury Velvet Coats</span>
          <span>·</span>
          <span>Long Formal Cashmere Overcoats</span>
          <span>·</span>
          <span>Classic Black &amp; Espresso Brown Coats</span>
          <span>·</span>
          <span>Charcoal Herringbone Coats</span>
          <span>·</span>
          <span>Custom Made-to-Measure Tailoring</span>
        </div>

        <div className="footer-bottom">
          <span>© 2026 ZEESHAN — Premium Winter Wear. All Rights Reserved.</span>
          <span style={{ color: 'var(--muted)' }}>
            Crafted for Distinction · Winter Dress &amp; Velvet Coats
          </span>
        </div>
      </div>
    </footer>
  );
}
