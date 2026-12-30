import React, { useEffect, useState } from 'react';
import { X, ShoppingBag, Scissors, Check, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ProductDetailModal() {
  const { selectedProduct, setSelectedProduct, addToCart, navigateToCustomize } = useStore();
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState('L');

  useEffect(() => {
    if (selectedProduct) {
      setSelectedColor(selectedProduct.colors?.[0] || null);
      setSelectedSize(selectedProduct.sizes?.includes('L') ? 'L' : selectedProduct.sizes?.[0] || 'L');
    }
  }, [selectedProduct]);

  if (!selectedProduct) return null;

  return (
    <div className="modal-backdrop" onClick={() => setSelectedProduct(null)}>
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-label={selectedProduct.name}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={() => setSelectedProduct(null)}
          aria-label="Close product details"
        >
          <X size={18} />
        </button>

        <div className="product-modal-grid">
          <div className="product-modal-img">
            {selectedProduct.soldOut && <div className="sold-out-ribbon">SOLD OUT</div>}
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              style={{
                objectPosition: selectedProduct.imagePosition || '50% 10%',
                filter: selectedProduct.imageFilter || undefined,
              }}
            />
          </div>

          <div className="product-modal-info">
            <div>
              <span className="eyebrow">{selectedProduct.edition || selectedProduct.category}</span>
              <h2
                className="display-title"
                style={{ fontSize: '2.3rem', marginTop: 10, marginBottom: 6 }}
              >
                {selectedProduct.name}
              </h2>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.85rem',
                  color: 'var(--gold-light)',
                }}
              >
                ${selectedProduct.price.toLocaleString()}
              </div>
            </div>

            <p style={{ fontSize: '0.84rem', color: 'var(--cream-soft)', lineHeight: 1.75 }}>
              {selectedProduct.fullDescription || selectedProduct.description}
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 10,
                padding: '14px 16px',
                background: 'var(--bg-card)',
                border: '1px solid rgba(200,169,107,0.18)',
                fontSize: '0.74rem',
              }}
            >
              <div>
                <span style={{ color: 'var(--muted)', display: 'block', fontSize: '0.6rem', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                  Coat Type
                </span>
                {selectedProduct.coatType}
              </div>
              <div>
                <span style={{ color: 'var(--muted)', display: 'block', fontSize: '0.6rem', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                  Fabric
                </span>
                {selectedProduct.fabric}
              </div>
              {selectedProduct.defaultCollar && (
                <div>
                  <span style={{ color: 'var(--muted)', display: 'block', fontSize: '0.6rem', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                    Collar
                  </span>
                  {selectedProduct.defaultCollar}
                </div>
              )}
              {selectedProduct.defaultButton && (
                <div>
                  <span style={{ color: 'var(--muted)', display: 'block', fontSize: '0.6rem', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                    Buttons
                  </span>
                  {selectedProduct.defaultButton}
                </div>
              )}
            </div>

            {selectedProduct.colors?.length > 0 && (
              <div>
                <div className="field-label" style={{ marginBottom: 8 }}>
                  Color: {selectedColor?.name}
                </div>
                <div className="swatch-row" style={{ marginBottom: 0 }}>
                  {selectedProduct.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      className={`color-swatch ${selectedColor?.name === c.name ? 'active' : ''}`}
                      onClick={() => setSelectedColor(c)}
                      title={c.name}
                    >
                      <span className="color-swatch-inner" style={{ backgroundColor: c.hex }} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {!selectedProduct.soldOut && (
              <div>
                <div className="field-label" style={{ marginBottom: 8 }}>
                  Select Size
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {(selectedProduct.sizes || ['S', 'M', 'L', 'XL', 'XXL']).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      className={`filter-pill ${selectedSize === sz ? 'active' : ''}`}
                      onClick={() => {
                        if (sz === 'Custom') {
                          navigateToCustomize(selectedProduct, false);
                        } else {
                          setSelectedSize(sz);
                        }
                      }}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 'auto' }}>
              {selectedProduct.soldOut ? (
                <button
                  className="btn-gold"
                  onClick={() => navigateToCustomize(selectedProduct, true)}
                >
                  <Scissors size={15} /> Request a Similar Design
                </button>
              ) : (
                <>
                  <button
                    className="btn-gold"
                    onClick={() => {
                      addToCart(selectedProduct, selectedColor, selectedSize);
                      setSelectedProduct(null);
                    }}
                  >
                    <ShoppingBag size={15} /> Add to Bag — ${selectedProduct.price.toLocaleString()}
                  </button>
                  <button
                    className="btn-outline"
                    onClick={() => navigateToCustomize(selectedProduct, false)}
                  >
                    <Scissors size={14} /> Customize This Coat
                  </button>
                </>
              )}
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 16,
                fontSize: '0.68rem',
                color: 'var(--muted)',
                paddingTop: 8,
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Check size={13} color="var(--gold)" /> Complimentary Garment Bag
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <ShieldCheck size={13} color="var(--gold)" /> Atelier Quality Guarantee
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
