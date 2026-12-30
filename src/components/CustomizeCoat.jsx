import React, { useEffect, useMemo, useState } from 'react';
import {
  Scissors,
  Upload,
  X,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  Ruler,
} from 'lucide-react';
import { CUSTOMIZE_OPTIONS } from '../data/coats';
import { useStore } from '../context/StoreContext';

export default function CustomizeCoat() {
  const { customizeSeed, submitCustomOrder } = useStore();

  const [coatType, setCoatType] = useState(CUSTOMIZE_OPTIONS.coatTypes[0].name);
  const [fabric, setFabric] = useState(CUSTOMIZE_OPTIONS.fabrics[1].name);
  const [color, setColor] = useState(CUSTOMIZE_OPTIONS.colors[0]);
  const [length, setLength] = useState(CUSTOMIZE_OPTIONS.lengths[1].name);
  const [collar, setCollar] = useState(CUSTOMIZE_OPTIONS.collars[0].name);
  const [buttonStyle, setButtonStyle] = useState(CUSTOMIZE_OPTIONS.buttons[0].name);
  const [sizingMode, setSizingMode] = useState('standard'); // 'standard' | 'custom'
  const [standardSize, setStandardSize] = useState('L');
  const [measurements, setMeasurements] = useState({
    chest: '',
    shoulder: '',
    waist: '',
    sleeve: '',
    coatLength: '',
    height: '',
  });
  const [referenceImage, setReferenceImage] = useState(null);
  const [referenceFileName, setReferenceFileName] = useState('');
  const [instructions, setInstructions] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [referenceCoatName, setReferenceCoatName] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    if (!customizeSeed?.nonce) return;
    const { coat, isSimilarRequest } = customizeSeed;
    if (!coat) return;

    setCoatType(coat.coatType || 'Winter Dress Coat');
    if (coat.defaultCollar) setCollar(coat.defaultCollar);
    if (coat.defaultLength) setLength(coat.defaultLength);
    if (coat.defaultButton) setButtonStyle(coat.defaultButton);

    if (coat.coatType === 'Velvet Coat') {
      setFabric('Imperial Silk Velvet');
    } else if (coat.fabric?.toLowerCase().includes('herringbone')) {
      setFabric('Herringbone Melton Wool');
    } else {
      setFabric('Pure Cashmere Blend');
    }

    const firstHex = coat.colors?.[0]?.hex?.toLowerCase();
    const matchedColor =
      CUSTOMIZE_OPTIONS.colors.find((c) => c.hex.toLowerCase() === firstHex) ||
      (coat.name.toLowerCase().includes('espresso') || coat.name.toLowerCase().includes('walnut')
        ? CUSTOMIZE_OPTIONS.colors[1]
        : coat.name.toLowerCase().includes('charcoal')
          ? CUSTOMIZE_OPTIONS.colors[2]
          : coat.name.toLowerCase().includes('cream')
            ? CUSTOMIZE_OPTIONS.colors[3]
            : CUSTOMIZE_OPTIONS.colors[0]);
    setColor(matchedColor);

    setReferenceCoatName(coat.name);
    if (isSimilarRequest) {
      setInstructions(
        `Requesting a bespoke design inspired by sold-out archive piece "${coat.name}". Please advise on closest luxury fabric and detailing options.`
      );
    } else {
      setInstructions(`Based on "${coat.name}" with personalized tailoring preferences.`);
    }
  }, [customizeSeed]);

  const previewImage = useMemo(() => {
    if (referenceImage) return referenceImage;
    if (coatType === 'Velvet Coat') {
      if (color.name === 'Obsidian Black') return '/images/soldout-aurelia-gold.jpg';
      return '/images/coat-imperial-velvet.jpg';
    }
    if (color.name === 'Dark Espresso') return '/images/coat-espresso-double.jpg';
    if (color.name === 'Charcoal Slate') return '/images/coat-charcoal-heritage.jpg';
    return '/images/coat-sovereign-black.jpg';
  }, [coatType, color, referenceImage]);

  const estimatedPrice = useMemo(() => {
    const typeAdd =
      CUSTOMIZE_OPTIONS.coatTypes.find((t) => t.name === coatType)?.addPrice || 0;
    const fabPrice =
      CUSTOMIZE_OPTIONS.fabrics.find((f) => f.name === fabric)?.addPrice || 750;
    const lenAdd =
      CUSTOMIZE_OPTIONS.lengths.find((l) => l.name === length)?.addPrice || 0;
    const colAdd =
      CUSTOMIZE_OPTIONS.collars.find((c) => c.name === collar)?.addPrice || 0;
    const btnAdd =
      CUSTOMIZE_OPTIONS.buttons.find((b) => b.name === buttonStyle)?.addPrice || 0;
    const bespokeAdd = sizingMode === 'custom' ? 85 : 0;
    return fabPrice + typeAdd + lenAdd + colAdd + btnAdd + bespokeAdd;
  }, [coatType, fabric, length, collar, buttonStyle, sizingMode]);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setReferenceFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => setReferenceImage(reader.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const order = submitCustomOrder({
      customerName: customerName || 'Valued Client',
      customerEmail: customerEmail || 'client@zeeshanluxury.com',
      customerPhone: customerPhone || 'Not provided',
      coatType,
      fabric,
      color: color.name,
      length,
      collar,
      buttonStyle,
      sizingMode,
      size: sizingMode === 'standard' ? standardSize : 'Custom Measurements',
      measurements: sizingMode === 'custom' ? measurements : null,
      referenceCoatName,
      referenceImage,
      instructions,
      estimatedPrice,
    });
    setConfirmation(order);
  };

  const whatsappSummary = confirmation
    ? encodeURIComponent(
        `Hello ZEESHAN Atelier, I just submitted Custom Order ${confirmation.id}: ${confirmation.coatType} in ${confirmation.color} (${confirmation.fabric}), ${confirmation.length}, ${confirmation.collar}, ${confirmation.buttonStyle}. Estimated: $${confirmation.estimatedPrice}.`
      )
    : '';

  return (
    <section className="section section-charcoal" id="customize">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Bespoke Atelier</span>
          <h2>Customize Your Coat</h2>
          <p>
            Design a one-of-one ZEESHAN coat crafted exclusively to your taste, fabric
            preference, and personal measurements. Every custom commission is cut individually by
            our master tailors.
          </p>
        </div>

        <div className="customize-layout">
          {/* Sticky Live Bespoke Spec Card */}
          <div className="bespoke-preview-card">
            <div className="preview-visual">
              <img src={previewImage} alt="Live Custom Coat Preview" />
              {!referenceImage && (
                <div
                  className="preview-color-tint"
                  style={{ backgroundColor: color.tint }}
                />
              )}
              <span className="preview-badge">
                {referenceImage ? 'Your Reference Image' : `${coatType} Preview`}
              </span>
            </div>

            {referenceCoatName && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  padding: '9px 12px',
                  marginBottom: 16,
                  background: 'rgba(200,169,107,0.1)',
                  border: '1px solid var(--gold-border)',
                  fontSize: '0.7rem',
                  color: 'var(--gold-light)',
                }}
              >
                <span>
                  <Sparkles size={12} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                  Inspired by: <strong>{referenceCoatName}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setReferenceCoatName('')}
                  aria-label="Clear reference coat"
                >
                  <X size={13} />
                </button>
              </div>
            )}

            <div className="preview-summary-list">
              <div className="preview-summary-row">
                <span>Coat Type</span>
                <strong>{coatType}</strong>
              </div>
              <div className="preview-summary-row">
                <span>Fabric</span>
                <strong>{fabric}</strong>
              </div>
              <div className="preview-summary-row">
                <span>Color</span>
                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                  <span
                    style={{
                      width: 11,
                      height: 11,
                      borderRadius: '50%',
                      background: color.hex,
                      border: '1px solid rgba(255,255,255,0.4)',
                    }}
                  />
                  {color.name}
                </strong>
              </div>
              <div className="preview-summary-row">
                <span>Length</span>
                <strong>{length}</strong>
              </div>
              <div className="preview-summary-row">
                <span>Collar</span>
                <strong>{collar}</strong>
              </div>
              <div className="preview-summary-row">
                <span>Buttons</span>
                <strong>{buttonStyle}</strong>
              </div>
              <div className="preview-summary-row">
                <span>Sizing</span>
                <strong>
                  {sizingMode === 'standard'
                    ? `Standard ${standardSize}`
                    : 'Custom Measurements (+$85)'}
                </strong>
              </div>
            </div>

            <div className="preview-total">
              <span>Estimated Total</span>
              <strong>${estimatedPrice.toLocaleString()}</strong>
            </div>
            <p style={{ fontSize: '0.68rem', color: 'var(--muted)', marginTop: 6 }}>
              Final quote confirmed by our atelier after reviewing fabric availability and
              reference instructions. Delivery in 14–21 days.
            </p>
          </div>

          {/* Interactive Customization Form */}
          <form className="bespoke-form" onSubmit={handleSubmit}>
            {/* 01 Coat Type */}
            <div>
              <h3 className="form-step-title">
                <span className="form-step-num">01</span> Select Coat Type
              </h3>
              <div className="option-grid-2">
                {CUSTOMIZE_OPTIONS.coatTypes.map((opt) => (
                  <button
                    type="button"
                    key={opt.name}
                    className={`option-card ${coatType === opt.name ? 'active' : ''}`}
                    onClick={() => setCoatType(opt.name)}
                  >
                    <strong>{opt.name}</strong>
                    <span>
                      {opt.note} {opt.addPrice > 0 ? `(+$${opt.addPrice})` : '(Base)'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 02 Fabric */}
            <div>
              <h3 className="form-step-title">
                <span className="form-step-num">02</span> Choose Fabric
              </h3>
              <div className="option-grid-3">
                {CUSTOMIZE_OPTIONS.fabrics.map((opt) => (
                  <button
                    type="button"
                    key={opt.name}
                    className={`option-card ${fabric === opt.name ? 'active' : ''}`}
                    onClick={() => setFabric(opt.name)}
                  >
                    <strong>{opt.name}</strong>
                    <span>
                      {opt.note} · ${opt.addPrice}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 03 Color */}
            <div>
              <h3 className="form-step-title">
                <span className="form-step-num">03</span> Select Color
              </h3>
              <div className="option-grid-3">
                {CUSTOMIZE_OPTIONS.colors.map((c) => (
                  <button
                    type="button"
                    key={c.name}
                    className={`color-option-btn ${color.name === c.name ? 'active' : ''}`}
                    onClick={() => setColor(c)}
                  >
                    <span className="color-dot" style={{ backgroundColor: c.hex }} />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 04 Length */}
            <div>
              <h3 className="form-step-title">
                <span className="form-step-num">04</span> Select Coat Length
              </h3>
              <div className="option-grid-3">
                {CUSTOMIZE_OPTIONS.lengths.map((opt) => (
                  <button
                    type="button"
                    key={opt.name}
                    className={`option-card ${length === opt.name ? 'active' : ''}`}
                    onClick={() => setLength(opt.name)}
                  >
                    <strong>{opt.name}</strong>
                    <span>
                      {opt.note} {opt.addPrice > 0 ? `(+$${opt.addPrice})` : '(Included)'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 05 Collar Style */}
            <div>
              <h3 className="form-step-title">
                <span className="form-step-num">05</span> Choose Collar Style
              </h3>
              <div className="option-grid-2">
                {CUSTOMIZE_OPTIONS.collars.map((opt) => (
                  <button
                    type="button"
                    key={opt.name}
                    className={`option-card ${collar === opt.name ? 'active' : ''}`}
                    onClick={() => setCollar(opt.name)}
                  >
                    <strong>{opt.name}</strong>
                    <span>
                      {opt.note} {opt.addPrice > 0 ? `(+$${opt.addPrice})` : '(Included)'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 06 Button Style */}
            <div>
              <h3 className="form-step-title">
                <span className="form-step-num">06</span> Choose Button Style
              </h3>
              <div className="option-grid-2">
                {CUSTOMIZE_OPTIONS.buttons.map((opt) => (
                  <button
                    type="button"
                    key={opt.name}
                    className={`option-card ${buttonStyle === opt.name ? 'active' : ''}`}
                    onClick={() => setButtonStyle(opt.name)}
                  >
                    <strong>{opt.name}</strong>
                    <span>
                      {opt.note} {opt.addPrice > 0 ? `(+$${opt.addPrice})` : '(Included)'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* 07 Size or Custom Measurements */}
            <div>
              <h3 className="form-step-title">
                <span className="form-step-num">07</span> Size or Custom Measurements
              </h3>
              <div className="option-grid-2" style={{ marginBottom: 14 }}>
                <button
                  type="button"
                  className={`option-card ${sizingMode === 'standard' ? 'active' : ''}`}
                  onClick={() => setSizingMode('standard')}
                >
                  <strong>Standard Size</strong>
                  <span>Select S, M, L, XL, or XXL</span>
                </button>
                <button
                  type="button"
                  className={`option-card ${sizingMode === 'custom' ? 'active' : ''}`}
                  onClick={() => setSizingMode('custom')}
                >
                  <strong style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Ruler size={14} color="var(--gold)" /> Custom Measurements (+$85)
                  </strong>
                  <span>Exact made-to-measure tailoring</span>
                </button>
              </div>

              {sizingMode === 'standard' ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {CUSTOMIZE_OPTIONS.sizes.map((sz) => (
                    <button
                      type="button"
                      key={sz}
                      className={`filter-pill ${standardSize === sz ? 'active' : ''}`}
                      style={{ minWidth: 64 }}
                      onClick={() => setStandardSize(sz)}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="option-grid-3">
                  {[
                    { key: 'chest', label: 'Chest (in)' },
                    { key: 'shoulder', label: 'Shoulder Width (in)' },
                    { key: 'waist', label: 'Waist (in)' },
                    { key: 'sleeve', label: 'Sleeve Length (in)' },
                    { key: 'coatLength', label: 'Desired Coat Length (in)' },
                    { key: 'height', label: 'Height (e.g. 5\'11")' },
                  ].map((field) => (
                    <div key={field.key} className="field-group">
                      <label className="field-label">{field.label}</label>
                      <input
                        type="text"
                        className="field-input"
                        placeholder="Enter measurement"
                        value={measurements[field.key]}
                        onChange={(e) =>
                          setMeasurements((prev) => ({
                            ...prev,
                            [field.key]: e.target.value,
                          }))
                        }
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 08 Upload Reference Image */}
            <div>
              <h3 className="form-step-title">
                <span className="form-step-num">08</span> Upload Reference Image
              </h3>
              {!referenceImage ? (
                <label className="upload-zone" style={{ display: 'block' }}>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    style={{ display: 'none' }}
                  />
                  <Upload size={22} color="var(--gold)" style={{ margin: '0 auto 10px' }} />
                  <p style={{ fontSize: '0.84rem', color: 'var(--cream)', marginBottom: 4 }}>
                    Click to upload an inspiration photo or sketch
                  </p>
                  <p style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>
                    Supports PNG, JPG, WEBP · Optional
                  </p>
                </label>
              ) : (
                <div className="upload-preview-wrap">
                  <img
                    src={referenceImage}
                    alt="Uploaded reference"
                    className="upload-preview-thumb"
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.82rem', color: 'var(--cream)' }}>
                      {referenceFileName}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--gold)' }}>
                      Attached to your custom atelier brief
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => {
                      setReferenceImage(null);
                      setReferenceFileName('');
                    }}
                  >
                    <X size={14} /> Remove
                  </button>
                </div>
              )}
            </div>

            {/* 09 Client Details & Special Instructions */}
            <div>
              <h3 className="form-step-title">
                <span className="form-step-num">09</span> Contact &amp; Special Instructions
              </h3>
              <div className="option-grid-3" style={{ marginBottom: 14 }}>
                <div className="field-group">
                  <label className="field-label">Full Name *</label>
                  <input
                    type="text"
                    required
                    className="field-input"
                    placeholder="Your name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Email Address *</label>
                  <input
                    type="email"
                    required
                    className="field-input"
                    placeholder="you@domain.com"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">WhatsApp / Phone</label>
                  <input
                    type="tel"
                    className="field-input"
                    placeholder="+92 300 0000000"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="field-group">
                <label className="field-label">Special Instructions</label>
                <textarea
                  className="field-textarea"
                  placeholder="Monogram initials inside lining, preferred occasion date, pocket styling, embroidery details..."
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-gold"
              style={{ width: '100%', padding: '18px 34px', fontSize: '0.78rem' }}
            >
              <Scissors size={16} /> Submit Custom Order — ${estimatedPrice.toLocaleString()}
            </button>
          </form>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmation && (
        <div className="modal-backdrop" onClick={() => setConfirmation(null)}>
          <div
            className="modal-panel modal-panel-narrow"
            style={{ padding: 38, textAlign: 'center' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setConfirmation(null)}
              aria-label="Close confirmation"
            >
              <X size={17} />
            </button>
            <CheckCircle2
              size={48}
              color="var(--gold)"
              style={{ margin: '0 auto 18px' }}
            />
            <span className="eyebrow eyebrow-center">Commission Received</span>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2.2rem',
                marginTop: 10,
                marginBottom: 10,
              }}
            >
              Thank You, {confirmation.customerName}
            </h3>
            <p style={{ color: 'var(--cream-soft)', fontSize: '0.84rem', marginBottom: 18 }}>
              Your bespoke order reference is{' '}
              <strong style={{ color: 'var(--gold-light)' }}>{confirmation.id}</strong>. Our
              master tailor will contact you shortly to finalize fittings and fabric confirmation.
            </p>
            <div
              style={{
                textAlign: 'left',
                padding: 16,
                background: 'var(--bg-card)',
                border: '1px solid var(--gold-border)',
                fontSize: '0.78rem',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                marginBottom: 22,
              }}
            >
              <div>
                <span style={{ color: 'var(--muted)' }}>Design:</span> {confirmation.coatType} —{' '}
                {confirmation.color}
              </div>
              <div>
                <span style={{ color: 'var(--muted)' }}>Fabric:</span> {confirmation.fabric}
              </div>
              <div>
                <span style={{ color: 'var(--muted)' }}>Details:</span> {confirmation.length} ·{' '}
                {confirmation.collar} · {confirmation.buttonStyle}
              </div>
              <div>
                <span style={{ color: 'var(--muted)' }}>Estimate:</span>{' '}
                <strong style={{ color: 'var(--gold-light)' }}>
                  ${confirmation.estimatedPrice.toLocaleString()}
                </strong>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <a
                href={`https://wa.me/923114746202?text=${whatsappSummary}`}
                target="_blank"
                rel="noreferrer"
                className="whatsapp-btn"
                style={{ marginTop: 0 }}
              >
                <MessageCircle size={16} /> Share Brief on WhatsApp
              </a>
              <button className="btn-outline" onClick={() => setConfirmation(null)}>
                Continue Exploring
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
