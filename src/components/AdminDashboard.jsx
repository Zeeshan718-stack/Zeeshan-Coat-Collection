import React, { useState } from 'react';
import {
  X,
  Plus,
  Trash2,
  RotateCcw,
  Lock,
  CheckCircle2,
  Upload,
  Save,
  Package,
  Scissors,
  Mail,
} from 'lucide-react';
import { CATEGORIES, CURATED_IMAGES } from '../data/coats';
import { useStore } from '../context/StoreContext';

export default function AdminDashboard() {
  const {
    coats,
    orders,
    customOrders,
    inquiries,
    isAdminOpen,
    setIsAdminOpen,
    addCoat,
    updateCoat,
    toggleSoldOut,
    deleteCoat,
    resetCatalog,
  } = useStore();

  const [tab, setTab] = useState('inventory'); // 'inventory' | 'add' | 'orders'
  const [priceDrafts, setPriceDrafts] = useState({});
  const [newCoat, setNewCoat] = useState({
    name: '',
    category: 'Winter Dress Coats',
    coatType: 'Winter Dress Coat',
    price: '880',
    fabric: 'Italian Wool-Cashmere',
    description: '',
    image: CURATED_IMAGES[0].url,
    soldOut: false,
  });

  if (!isAdminOpen) return null;

  const availableCount = coats.filter((c) => !c.soldOut).length;
  const soldOutCount = coats.filter((c) => c.soldOut).length;

  const handleSavePrice = (coat) => {
    const val = Number(priceDrafts[coat.id] ?? coat.price);
    if (!Number.isFinite(val) || val <= 0) return;
    updateCoat(coat.id, { price: Math.round(val) });
  };

  const handleAddImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setNewCoat((prev) => ({ ...prev, image: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleCreateCoat = (e) => {
    e.preventDefault();
    if (!newCoat.name.trim()) return;
    addCoat({
      name: newCoat.name.trim(),
      category: newCoat.category,
      coatType: newCoat.coatType,
      price: Math.max(1, Number(newCoat.price) || 850),
      fabric: newCoat.fabric || 'Luxury Winter Blend',
      description:
        newCoat.description.trim() ||
        'Tailored inside the ZEESHAN atelier with signature luxury craftsmanship.',
      fullDescription:
        newCoat.description.trim() ||
        'Tailored inside the ZEESHAN atelier with signature luxury craftsmanship, structured shoulders, and silk-cupro lining.',
      image: newCoat.image,
      soldOut: newCoat.soldOut,
    });
    setNewCoat({
      name: '',
      category: 'Winter Dress Coats',
      coatType: 'Winter Dress Coat',
      price: '880',
      fabric: 'Italian Wool-Cashmere',
      description: '',
      image: CURATED_IMAGES[0].url,
      soldOut: false,
    });
    setTab('inventory');
  };

  return (
    <div className="modal-backdrop" onClick={() => setIsAdminOpen(false)}>
      <div
        className="modal-panel modal-panel-wide"
        role="dialog"
        aria-modal="true"
        aria-label="ZEESHAN Product Management Dashboard"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={() => setIsAdminOpen(false)}
          aria-label="Close dashboard"
        >
          <X size={18} />
        </button>

        <div className="admin-header">
          <div>
            <span className="eyebrow">Atelier Back Office</span>
            <h2 className="display-title" style={{ fontSize: '2.15rem', marginTop: 6 }}>
              ZEESHAN Product Management
            </h2>
          </div>
          <div style={{ display: 'flex', gap: 10, paddingRight: 46 }}>
            <button className="btn-ghost" onClick={resetCatalog}>
              <RotateCcw size={13} /> Reset Demo Data
            </button>
          </div>
        </div>

        <div className="admin-stats">
          <div className="admin-stat-box">
            <span>Total Designs</span>
            <strong>{coats.length}</strong>
          </div>
          <div className="admin-stat-box">
            <span>Available</span>
            <strong>{availableCount}</strong>
          </div>
          <div className="admin-stat-box">
            <span>Sold Out Archive</span>
            <strong>{soldOutCount}</strong>
          </div>
          <div className="admin-stat-box">
            <span>Custom Orders</span>
            <strong>{customOrders.length}</strong>
          </div>
          <div className="admin-stat-box">
            <span>Store Orders</span>
            <strong>{orders.length}</strong>
          </div>
        </div>

        <div className="admin-tabs">
          <button
            className={`filter-pill ${tab === 'inventory' ? 'active' : ''}`}
            onClick={() => setTab('inventory')}
          >
            Inventory &amp; Prices ({coats.length})
          </button>
          <button
            className={`filter-pill ${tab === 'add' ? 'active' : ''}`}
            onClick={() => setTab('add')}
          >
            <Plus size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Add New Coat
          </button>
          <button
            className={`filter-pill ${tab === 'orders' ? 'active' : ''}`}
            onClick={() => setTab('orders')}
          >
            Orders &amp; Inquiries ({orders.length + customOrders.length + inquiries.length})
          </button>
        </div>

        <div className="admin-body">
          {tab === 'inventory' && (
            <div className="table-scroll">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Design</th>
                    <th>Category</th>
                    <th>Price (USD)</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {coats.map((coat) => (
                    <tr key={coat.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <img src={coat.image} alt={coat.name} className="admin-thumb" />
                          <div>
                            <strong style={{ color: 'var(--cream)', display: 'block' }}>
                              {coat.name}
                            </strong>
                            <span style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>
                              {coat.coatType} · {coat.fabric}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td style={{ color: 'var(--cream-soft)' }}>{coat.category}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <input
                            type="number"
                            min="1"
                            className="field-input"
                            style={{ width: 96, padding: '7px 9px', fontSize: '0.8rem' }}
                            value={priceDrafts[coat.id] ?? coat.price}
                            onChange={(e) =>
                              setPriceDrafts((prev) => ({
                                ...prev,
                                [coat.id]: e.target.value,
                              }))
                            }
                          />
                          <button
                            className="btn-ghost"
                            style={{ padding: '7px 9px' }}
                            title="Save price"
                            onClick={() => handleSavePrice(coat)}
                          >
                            <Save size={13} />
                          </button>
                        </div>
                      </td>
                      <td>
                        {coat.soldOut ? (
                          <span className="status-badge status-soldout">
                            <Lock size={11} /> Sold Out
                          </span>
                        ) : (
                          <span className="status-badge status-available">
                            <CheckCircle2 size={11} /> Available
                          </span>
                        )}
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <button
                            className={coat.soldOut ? 'btn-outline btn-sm' : 'btn-danger'}
                            onClick={() => toggleSoldOut(coat.id)}
                          >
                            {coat.soldOut ? 'Mark Available' : 'Mark SOLD OUT'}
                          </button>
                          <button
                            className="btn-ghost"
                            style={{ padding: '8px 10px' }}
                            title="Delete coat"
                            onClick={() => deleteCoat(coat.id)}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: 14 }}>
                Changes save automatically in your browser. Toggling a coat to{' '}
                <strong>SOLD OUT</strong> immediately moves it into the Exclusive Sold-Out
                Collection gallery on the homepage.
              </p>
            </div>
          )}

          {tab === 'add' && (
            <form
              onSubmit={handleCreateCoat}
              style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 28 }}
            >
              <div>
                <div className="field-label" style={{ marginBottom: 8 }}>
                  Coat Image Preview
                </div>
                <div
                  style={{
                    aspectRatio: '3 / 4',
                    border: '1px solid var(--gold-border)',
                    overflow: 'hidden',
                    background: '#0a0908',
                    marginBottom: 12,
                  }}
                >
                  <img
                    src={newCoat.image}
                    alt="New coat preview"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <label
                  className="btn-outline btn-sm"
                  style={{ width: '100%', cursor: 'pointer', marginBottom: 10 }}
                >
                  <Upload size={13} /> Upload Custom Photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAddImageUpload}
                    style={{ display: 'none' }}
                  />
                </label>
                <div className="field-group">
                  <label className="field-label">Or Pick Curated Photo</label>
                  <select
                    className="field-select"
                    value={
                      CURATED_IMAGES.some((i) => i.url === newCoat.image)
                        ? newCoat.image
                        : CURATED_IMAGES[0].url
                    }
                    onChange={(e) => setNewCoat({ ...newCoat, image: e.target.value })}
                  >
                    {CURATED_IMAGES.map((img) => (
                      <option key={img.url} value={img.url}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="option-grid-2">
                  <div className="field-group">
                    <label className="field-label">Coat Name *</label>
                    <input
                      required
                      type="text"
                      className="field-input"
                      placeholder="e.g. Royal Obsidian Coat"
                      value={newCoat.name}
                      onChange={(e) => setNewCoat({ ...newCoat, name: e.target.value })}
                    />
                  </div>
                  <div className="field-group">
                    <label className="field-label">Price (USD) *</label>
                    <input
                      required
                      type="number"
                      min="1"
                      className="field-input"
                      value={newCoat.price}
                      onChange={(e) => setNewCoat({ ...newCoat, price: e.target.value })}
                    />
                  </div>
                </div>

                <div className="option-grid-3">
                  <div className="field-group">
                    <label className="field-label">Category</label>
                    <select
                      className="field-select"
                      value={newCoat.category}
                      onChange={(e) => setNewCoat({ ...newCoat, category: e.target.value })}
                    >
                      {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field-group">
                    <label className="field-label">Coat Type</label>
                    <select
                      className="field-select"
                      value={newCoat.coatType}
                      onChange={(e) => setNewCoat({ ...newCoat, coatType: e.target.value })}
                    >
                      <option value="Winter Dress Coat">Winter Dress Coat</option>
                      <option value="Velvet Coat">Velvet Coat</option>
                    </select>
                  </div>
                  <div className="field-group">
                    <label className="field-label">Availability</label>
                    <select
                      className="field-select"
                      value={newCoat.soldOut ? 'soldout' : 'available'}
                      onChange={(e) =>
                        setNewCoat({ ...newCoat, soldOut: e.target.value === 'soldout' })
                      }
                    >
                      <option value="available">Available in Gallery</option>
                      <option value="soldout">Sold Out Archive</option>
                    </select>
                  </div>
                </div>

                <div className="field-group">
                  <label className="field-label">Fabric Specification</label>
                  <input
                    type="text"
                    className="field-input"
                    placeholder="e.g. Pure Italian Cashmere & Silk Velvet"
                    value={newCoat.fabric}
                    onChange={(e) => setNewCoat({ ...newCoat, fabric: e.target.value })}
                  />
                </div>

                <div className="field-group">
                  <label className="field-label">Short Description *</label>
                  <textarea
                    required
                    className="field-textarea"
                    placeholder="Describe silhouette, lapel style, tailoring details..."
                    value={newCoat.description}
                    onChange={(e) => setNewCoat({ ...newCoat, description: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn-gold">
                  <Plus size={15} /> Add Coat to ZEESHAN Gallery
                </button>
              </div>
            </form>
          )}

          {tab === 'orders' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
              <div>
                <h4
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.45rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 12,
                  }}
                >
                  <Scissors size={16} color="var(--gold)" /> Bespoke Custom Orders (
                  {customOrders.length})
                </h4>
                {customOrders.length === 0 ? (
                  <p style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                    No bespoke custom orders submitted yet.
                  </p>
                ) : (
                  <div style={{ display: 'grid', gap: 12 }}>
                    {customOrders.map((co) => (
                      <div
                        key={co.id}
                        style={{
                          padding: 16,
                          background: 'var(--bg-card)',
                          border: '1px solid var(--gold-border)',
                          display: 'flex',
                          gap: 16,
                          alignItems: 'flex-start',
                        }}
                      >
                        {co.referenceImage && (
                          <img
                            src={co.referenceImage}
                            alt="Client reference"
                            style={{ width: 64, height: 80, objectFit: 'cover' }}
                          />
                        )}
                        <div style={{ flex: 1, fontSize: '0.8rem' }}>
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              marginBottom: 6,
                            }}
                          >
                            <strong style={{ color: 'var(--gold-light)' }}>
                              {co.id} — {co.customerName}
                            </strong>
                            <strong>${co.estimatedPrice?.toLocaleString()}</strong>
                          </div>
                          <div style={{ color: 'var(--cream-soft)' }}>
                            {co.coatType} · {co.fabric} · {co.color} · {co.length} · {co.collar} ·{' '}
                            {co.buttonStyle}
                          </div>
                          <div style={{ color: 'var(--muted)', fontSize: '0.74rem', marginTop: 4 }}>
                            Size: {co.size} · Contact: {co.customerEmail} / {co.customerPhone}
                          </div>
                          {co.instructions && (
                            <div style={{ color: 'var(--cream-soft)', fontSize: '0.75rem', marginTop: 6, fontStyle: 'italic' }}>
                              “{co.instructions}”
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h4
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.45rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 12,
                  }}
                >
                  <Package size={16} color="var(--gold)" /> Storefront Checkout Orders (
                  {orders.length})
                </h4>
                {orders.length === 0 ? (
                  <p style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                    No storefront orders placed yet.
                  </p>
                ) : (
                  <div style={{ display: 'grid', gap: 12 }}>
                    {orders.map((ord) => (
                      <div
                        key={ord.id}
                        style={{
                          padding: 16,
                          background: 'var(--bg-card)',
                          border: '1px solid rgba(200,169,107,0.2)',
                          fontSize: '0.8rem',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                          <strong style={{ color: 'var(--gold-light)' }}>
                            {ord.id} — {ord.customer.name}
                          </strong>
                          <strong>${ord.total.toLocaleString()}</strong>
                        </div>
                        <div style={{ color: 'var(--muted)', fontSize: '0.74rem' }}>
                          {ord.items.map((i) => `${i.qty}× ${i.name} (${i.size})`).join(', ')}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h4
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.45rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 12,
                  }}
                >
                  <Mail size={16} color="var(--gold)" /> Contact Inquiries ({inquiries.length})
                </h4>
                {inquiries.length === 0 ? (
                  <p style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                    No inquiries received yet.
                  </p>
                ) : (
                  <div style={{ display: 'grid', gap: 10 }}>
                    {inquiries.map((inq) => (
                      <div
                        key={inq.id}
                        style={{
                          padding: 14,
                          background: 'var(--bg-card)',
                          border: '1px solid rgba(200,169,107,0.2)',
                          fontSize: '0.78rem',
                        }}
                      >
                        <strong style={{ color: 'var(--gold-light)' }}>
                          {inq.inquiryType}
                        </strong>{' '}
                        — {inq.name} ({inq.email})
                        <p style={{ color: 'var(--cream-soft)', marginTop: 4 }}>{inq.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
