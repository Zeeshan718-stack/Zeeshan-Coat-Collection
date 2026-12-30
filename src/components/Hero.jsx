import React from 'react';
import { ArrowRight, Scissors, Award, ShieldCheck, Globe } from 'lucide-react';
import { CrestSVG } from './BrandMark';

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section className="hero" id="home">
        <div className="hero-bg">
          <img
            src="/images/hero-model.jpg"
            alt="Handsome male model wearing a bespoke black double-breasted ZEESHAN winter coat"
          />
        </div>
        <div className="hero-overlay" />

        <div className="container">
          <div className="hero-content">
            <div className="hero-brand-badge">
              <CrestSVG size={22} />
              <span className="hero-brand-wordmark">ZEESHAN</span>
              <span className="hero-brand-divider" />
              <span className="hero-brand-edition">Autumn / Winter 2026</span>
            </div>

            <h1 className="hero-title">
              Wear Elegance.
              <br />
              <em>Define Your Style.</em>
            </h1>

            <p className="hero-subtitle">
              Discover Premium Winter Coats Crafted for Your Personality.
            </p>

            <div className="hero-cta">
              <button className="btn-gold" onClick={() => scrollTo('collection')}>
                Explore Collection <ArrowRight size={15} />
              </button>
              <button className="btn-outline" onClick={() => scrollTo('customize')}>
                <Scissors size={14} /> Customize Your Coat
              </button>
            </div>

            <div className="hero-meta-bar">
              <div className="hero-meta-item">
                <strong>580 GSM</strong>
                <span>Pure Cashmere &amp; Velvet</span>
              </div>
              <div className="hero-meta-item">
                <strong>18+ Hrs</strong>
                <span>Hand-Finished Tailoring</span>
              </div>
              <div className="hero-meta-item">
                <strong>100%</strong>
                <span>Made-to-Measure Option</span>
              </div>
            </div>
          </div>
        </div>

        <button
          className="scroll-indicator"
          onClick={() => scrollTo('collection')}
          aria-label="Scroll to collection"
        >
          <span>Scroll</span>
          <span className="scroll-line" />
        </button>
      </section>

      <div className="pillars-strip">
        <div className="container">
          <div className="pillars-grid">
            <div className="pillar-item">
              <Award size={20} className="pillar-icon" />
              <div>
                <strong>Finest Textiles</strong>
                <span>Italian wool, cashmere &amp; silk velvet</span>
              </div>
            </div>
            <div className="pillar-item">
              <Scissors size={20} className="pillar-icon" />
              <div>
                <strong>Bespoke Fit</strong>
                <span>Tailored to exact personal measurements</span>
              </div>
            </div>
            <div className="pillar-item">
              <ShieldCheck size={20} className="pillar-icon" />
              <div>
                <strong>Numbered Archive</strong>
                <span>Exclusive collector-grade winter runs</span>
              </div>
            </div>
            <div className="pillar-item">
              <Globe size={20} className="pillar-icon" />
              <div>
                <strong>Private Concierge</strong>
                <span>Direct WhatsApp &amp; worldwide courier</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
