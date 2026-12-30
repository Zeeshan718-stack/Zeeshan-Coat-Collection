import React, { useMemo } from 'react';
import { Lock, Sparkles, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function SoldOutCollection() {
  const { coats, navigateToCustomize } = useStore();
  const soldOutCoats = useMemo(() => coats.filter((c) => c.soldOut), [coats]);

  return (
    <section className="section section-archive" id="archive">
      <div className="container">
        <div className="section-header centered">
          <span className="eyebrow eyebrow-center">Collector Archive</span>
          <h2>Exclusive Sold-Out Collection</h2>
          <p>
            Every limited-edition ZEESHAN masterpiece tells a story of rarity and uncompromising
            craftsmanship. These prestigious designs have been completely claimed by our patrons —
            request a bespoke piece inspired by any archive silhouette.
          </p>
        </div>

        {soldOutCoats.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '50px 24px',
              border: '1px solid rgba(200,169,107,0.22)',
              color: 'var(--muted)',
            }}
          >
            All current designs are currently available. Mark any coat as SOLD OUT inside Manage
            Catalog to showcase it here.
          </div>
        ) : (
          <div className="product-grid">
            {soldOutCoats.map((coat) => (
              <article key={coat.id} className="product-card archive-card">
                <div className="product-media">
                  <div className="sold-out-ribbon">SOLD OUT</div>
                  <span className="product-tag">{coat.edition || 'Archive Edition'}</span>
                  <img
                    src={coat.image}
                    alt={`${coat.name} — Sold Out Limited Edition ZEESHAN ${coat.coatType}`}
                    loading="lazy"
                    style={{
                      objectPosition: coat.imagePosition || '50% 10%',
                      transform: coat.imageScale ? `scale(${coat.imageScale})` : undefined,
                      filter: coat.imageFilter || undefined,
                    }}
                  />
                </div>

                <div className="product-body">
                  <span className="sold-out-stamp">
                    <Lock size={11} /> Sold Out
                  </span>

                  <div className="product-meta-row">
                    <h3 className="product-name">{coat.name}</h3>
                    {coat.price ? (
                      <div style={{ textAlign: 'right' }}>
                        <span
                          style={{
                            display: 'block',
                            fontSize: '0.54rem',
                            letterSpacing: '0.18em',
                            textTransform: 'uppercase',
                            color: 'var(--muted)',
                          }}
                        >
                          Original
                        </span>
                        <span className="archive-price-strike">
                          ${coat.price.toLocaleString()}
                        </span>
                      </div>
                    ) : null}
                  </div>

                  <p className="product-desc">{coat.description}</p>

                  <p className="archive-notice">
                    “This exclusive design has been sold out.”
                  </p>

                  <button
                    className="btn-outline"
                    style={{ width: '100%', marginTop: 'auto' }}
                    onClick={() => navigateToCustomize(coat, true)}
                  >
                    <Sparkles size={14} /> Request a Similar Design <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
