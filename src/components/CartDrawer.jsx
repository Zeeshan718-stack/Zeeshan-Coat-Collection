import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQty,
    removeFromCart,
    placeOrder,
  } = useStore();

  const [step, setStep] = useState('cart'); // 'cart' | 'checkout' | 'done'
  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    country: 'Pakistan',
    paymentMethod: 'Cash on Delivery / Private Transfer',
    notes: '',
  });
  const [lastOrder, setLastOrder] = useState(null);

  if (!isCartOpen) return null;

  const handleClose = () => {
    setIsCartOpen(false);
    setTimeout(() => setStep('cart'), 250);
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    const order = placeOrder(customer);
    setLastOrder(order);
    setStep('done');
  };

  return (
    <>
      <div className="drawer-backdrop" onClick={handleClose} />
      <aside className="cart-drawer" role="dialog" aria-label="Shopping Bag">
        <div className="drawer-header">
          <div>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.6rem',
                color: 'var(--cream)',
              }}
            >
              {step === 'cart'
                ? `Your Bag (${cartCount})`
                : step === 'checkout'
                  ? 'Private Checkout'
                  : 'Order Confirmed'}
            </span>
          </div>
          <button className="icon-btn" onClick={handleClose} aria-label="Close bag">
            <X size={16} />
          </button>
        </div>

        <div className="drawer-body">
          {step === 'done' && lastOrder ? (
            <div style={{ textAlign: 'center', padding: '40px 10px' }}>
              <CheckCircle2
                size={54}
                color="var(--gold)"
                style={{ margin: '0 auto 18px' }}
              />
              <span className="eyebrow eyebrow-center">Thank You</span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.1rem',
                  marginTop: 10,
                  marginBottom: 8,
                }}
              >
                Order {lastOrder.id}
              </h3>
              <p style={{ color: 'var(--cream-soft)', fontSize: '0.84rem', marginBottom: 22 }}>
                Your luxury ZEESHAN winter coat order has been received. Our concierge will
                confirm dispatch details via email &amp; WhatsApp.
              </p>
              <div
                style={{
                  textAlign: 'left',
                  padding: 16,
                  background: 'var(--bg-card)',
                  border: '1px solid var(--gold-border)',
                  fontSize: '0.78rem',
                  marginBottom: 24,
                }}
              >
                <div style={{ marginBottom: 6 }}>
                  <span style={{ color: 'var(--muted)' }}>Client:</span>{' '}
                  {lastOrder.customer.name}
                </div>
                <div style={{ marginBottom: 6 }}>
                  <span style={{ color: 'var(--muted)' }}>Shipping To:</span>{' '}
                  {lastOrder.customer.address}, {lastOrder.customer.city}
                </div>
                <div>
                  <span style={{ color: 'var(--muted)' }}>Total:</span>{' '}
                  <strong style={{ color: 'var(--gold-light)' }}>
                    ${lastOrder.total.toLocaleString()}
                  </strong>
                </div>
              </div>
              <button className="btn-gold" style={{ width: '100%' }} onClick={handleClose}>
                Continue Shopping
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form
              id="zeeshan-checkout-form"
              onSubmit={handleCheckoutSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
            >
              <button
                type="button"
                onClick={() => setStep('cart')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: '0.68rem',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--gold)',
                  marginBottom: 6,
                }}
              >
                <ArrowLeft size={14} /> Back to Bag
              </button>

              <div className="field-group">
                <label className="field-label">Full Name *</label>
                <input
                  required
                  type="text"
                  className="field-input"
                  value={customer.name}
                  onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                />
              </div>
              <div className="field-group">
                <label className="field-label">Email *</label>
                <input
                  required
                  type="email"
                  className="field-input"
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                />
              </div>
              <div className="field-group">
                <label className="field-label">Phone / WhatsApp *</label>
                <input
                  required
                  type="tel"
                  className="field-input"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                />
              </div>
              <div className="field-group">
                <label className="field-label">Shipping Address *</label>
                <input
                  required
                  type="text"
                  className="field-input"
                  value={customer.address}
                  onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                />
              </div>
              <div className="option-grid-2">
                <div className="field-group">
                  <label className="field-label">City *</label>
                  <input
                    required
                    type="text"
                    className="field-input"
                    value={customer.city}
                    onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Country</label>
                  <input
                    type="text"
                    className="field-input"
                    value={customer.country}
                    onChange={(e) => setCustomer({ ...customer, country: e.target.value })}
                  />
                </div>
              </div>
              <div className="field-group">
                <label className="field-label">Payment Preference</label>
                <select
                  className="field-select"
                  value={customer.paymentMethod}
                  onChange={(e) =>
                    setCustomer({ ...customer, paymentMethod: e.target.value })
                  }
                >
                  <option value="Cash on Delivery / Private Transfer">
                    Cash on Delivery / Private Bank Transfer
                  </option>
                  <option value="Card Payment (Concierge Invoice)">
                    Card Payment (Secure Concierge Invoice)
                  </option>
                </select>
              </div>
              <div className="field-group">
                <label className="field-label">Order Note (Optional)</label>
                <textarea
                  className="field-textarea"
                  style={{ minHeight: 70 }}
                  placeholder="Gift note, preferred delivery window..."
                  value={customer.notes}
                  onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
                />
              </div>
            </form>
          ) : cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '70px 18px' }}>
              <ShoppingBag
                size={42}
                color="var(--gold)"
                style={{ opacity: 0.55, margin: '0 auto 16px' }}
              />
              <p
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.65rem',
                  color: 'var(--cream)',
                  marginBottom: 8,
                }}
              >
                Your bag is empty
              </p>
              <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginBottom: 24 }}>
                Discover our winter dress coats and velvet evening pieces.
              </p>
              <button className="btn-outline" onClick={handleClose}>
                Explore Collection
              </button>
            </div>
          ) : (
            <div>
              {cart.map((item) => (
                <div key={item.cartKey} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 8,
                        marginBottom: 4,
                      }}
                    >
                      <strong
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.15rem',
                          fontWeight: 500,
                          lineHeight: 1.2,
                        }}
                      >
                        {item.name}
                      </strong>
                      <button
                        onClick={() => removeFromCart(item.cartKey)}
                        aria-label="Remove item"
                        style={{ color: 'var(--muted)' }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>
                      {item.color} · Size {item.size}
                    </span>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: 'auto',
                        paddingTop: 12,
                      }}
                    >
                      <div className="qty-control">
                        <button
                          onClick={() => updateCartQty(item.cartKey, -1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span>{item.qty}</span>
                        <button
                          onClick={() => updateCartQty(item.cartKey, 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.25rem',
                          color: 'var(--gold-light)',
                        }}
                      >
                        ${(item.price * item.qty).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && step !== 'done' && (
          <div className="drawer-footer">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.72rem',
                color: 'var(--muted)',
                marginBottom: 8,
              }}
            >
              <span>Complimentary Garment Bag &amp; Courier</span>
              <span style={{ color: 'var(--gold)' }}>Included</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                marginBottom: 16,
              }}
            >
              <span
                style={{
                  fontSize: '0.72rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--cream)',
                }}
              >
                Subtotal
              </span>
              <strong
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.9rem',
                  color: 'var(--gold-light)',
                }}
              >
                ${cartSubtotal.toLocaleString()}
              </strong>
            </div>

            {step === 'cart' ? (
              <button
                className="btn-gold"
                style={{ width: '100%' }}
                onClick={() => setStep('checkout')}
              >
                Proceed to Checkout <ArrowRight size={15} />
              </button>
            ) : (
              <button
                type="submit"
                form="zeeshan-checkout-form"
                className="btn-gold"
                style={{ width: '100%' }}
              >
                <ShieldCheck size={15} /> Confirm Order — ${cartSubtotal.toLocaleString()}
              </button>
            )}
          </div>
        )}
      </aside>
    </>
  );
}
