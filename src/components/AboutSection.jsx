import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function AboutSection() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="section section-dark" id="about">
      <div className="container">
        <div className="about-grid">
          {/* Editorial 3-Panel Tailoring Triptych */}
          <div className="about-image-frame">
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                display: 'grid',
                gridTemplateColumns: '1.35fr 1fr',
                gridTemplateRows: '1fr 1fr',
                gap: 10,
                aspectRatio: '16 / 12',
              }}
            >
              <div
                style={{
                  gridRow: '1 / 3',
                  overflow: 'hidden',
                  border: '1px solid rgba(200,169,107,0.3)',
                  background: '#0d0c0b',
                }}
              >
                <img
                  src="/images/soldout-aurelia-gold.jpg"
                  alt="Close-up of ZEESHAN antique gold embroidery on black velvet"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: '50% 42%',
                    transform: 'scale(1.55)',
                    border: 'none',
                  }}
                />
              </div>
              <div
                style={{
                  overflow: 'hidden',
                  border: '1px solid rgba(200,169,107,0.25)',
                  background: '#0d0c0b',
                }}
              >
                <img
                  src="/images/coat-imperial-velvet.jpg"
                  alt="ZEESHAN espresso silk-velvet lapel craftsmanship"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: '50% 45%',
                    transform: 'scale(1.85)',
                    border: 'none',
                  }}
                />
              </div>
              <div
                style={{
                  overflow: 'hidden',
                  border: '1px solid rgba(200,169,107,0.25)',
                  background: '#0d0c0b',
                }}
              >
                <img
                  src="/images/coat-charcoal-heritage.jpg"
                  alt="ZEESHAN charcoal herringbone wool tailoring detail"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: '55% 42%',
                    transform: 'scale(1.9)',
                    border: 'none',
                  }}
                />
              </div>
            </div>
          </div>

          <div>
            <span className="eyebrow">About ZEESHAN</span>
            <h2
              className="display-title"
              style={{
                fontSize: 'clamp(2.2rem, 3.8vw, 3.35rem)',
                marginTop: 14,
                marginBottom: 22,
              }}
            >
              Crafted with Passion. Designed for Excellence.
            </h2>

            <p
              style={{
                color: 'var(--cream-soft)',
                fontSize: '0.95rem',
                fontWeight: 300,
                lineHeight: 1.9,
              }}
            >
              ZEESHAN is a premium men&apos;s fashion brand dedicated to creating elegant winter
              dress coats and luxurious velvet coats. Every design represents confidence,
              individuality, and timeless style. We believe every man deserves a coat that reflects
              his personality.
            </p>

            <blockquote className="about-quote">
              “A truly tailored coat does not merely guard against winter — it announces presence
              before a single word is spoken.”
            </blockquote>

            <div className="about-stats">
              <div className="about-stat">
                <strong>18+</strong>
                <span>Hand-Finished Hours</span>
              </div>
              <div className="about-stat">
                <strong>100%</strong>
                <span>Bespoke Patterning</span>
              </div>
              <div className="about-stat">
                <strong>01/10</strong>
                <span>Limited Archive Runs</span>
              </div>
            </div>

            <div style={{ marginTop: 34 }}>
              <button className="btn-outline" onClick={() => scrollTo('customize')}>
                Commission Your Coat <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
