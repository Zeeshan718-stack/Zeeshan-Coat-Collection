import React, { useMemo, useState } from 'react';
import { Search, ShoppingBag, Scissors, Eye } from 'lucide-react';
import { CATEGORIES } from '../data/coats';
import { useStore } from '../context/StoreContext';

function ProductCard({ coat }) {
  const { addToCart, setSelectedProduct, navigateToCustomize } = useStore();
  const [activeColor, setActiveColor] = useState(coat.colors?.[0] || null);

  return (
    <article className="product-card">
      <div className="product-media">
        {coat.badge && <span className="product-tag">{coat.badge}</span>}
        <img
          src={coat.image}
          alt={`${coat.name} — ZEESHAN ${coat.coatType} in ${coat.fabric}`}
          loading="lazy"
          style={{
            objectPosition: coat.imagePosition || '50% 10%',
            transform: coat.imageScale ? `scale(${coat.imageScale})` : undefined,
            filter: coat.imageFilter || undefined,
          }}
        />
        <button
          className="product-quick-add"
          onClick={() => addToCart(coat, activeColor, 'L')}
        >
          <ShoppingBag size={14} /> Add to Bag
        </button>
      </div>

      <div className="product-body">
        <div className="product-category">{coat.category}</div>
        <div className="product-meta-row">
          <h3 className="product-name">{coat.name}</h3>
          <span className="product-price">${coat.price.toLocaleString()}</span>
        </div>

        <p className="product-desc">{coat.description}</p>

        {coat.colors?.length > 0 && (
          <div className="swatch-row">
            {coat.colors.map((c) => (
              <button
                key={c.name}
                type="button"
                className={`color-swatch ${activeColor?.name === c.name ? 'active' : ''}`}
                onClick={() => setActiveColor(c)}
                title={c.name}
                aria-label={`Select ${c.name}`}
              >
                <span className="color-swatch-inner" style={{ backgroundColor: c.hex }} />
              </button>
            ))}
            <span className="swatch-label">{activeColor?.name}</span>
          </div>
        )}

        <div className="product-actions">
          <button
            className="btn-gold btn-sm"
            onClick={() => navigateToCustomize(coat, false)}
          >
            <Scissors size={13} /> Customize
          </button>
          <button
            className="btn-outline btn-sm"
            onClick={() => setSelectedProduct(coat)}
          >
            <Eye size={13} /> Details
          </button>
        </div>
      </div>
    </article>
  );
}

export default function ProductCollection() {
  const { coats } = useStore();
  const [category, setCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const availableCoats = useMemo(() => coats.filter((c) => !c.soldOut), [coats]);

  const filtered = useMemo(() => {
    let list = availableCoats;

    if (category !== 'All') {
      list = list.filter(
        (c) => c.category === category || (c.tags && c.tags.includes(category))
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.fabric?.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.colors?.some((col) => col.name.toLowerCase().includes(q))
      );
    }

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [availableCoats, category, searchQuery, sortBy]);

  return (
    <section className="section section-dark" id="collection">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Signature Line</span>
          <h2>The Winter &amp; Velvet Collection</h2>
          <p>
            From structured classic black wool overcoats to luminous espresso velvet evening
            jackets — every ZEESHAN coat can be commissioned ready-to-wear or bespoke tailored to
            your exact silhouette.
          </p>
        </div>

        <div className="collection-toolbar">
          <div className="toolbar-top">
            <div className="search-box">
              <Search size={16} />
              <input
                id="collection-search"
                type="text"
                className="search-input"
                placeholder="Search coats, velvet, cashmere, black, brown..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span
                style={{
                  fontSize: '0.68rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: 'var(--muted)',
                }}
              >
                {filtered.length} {filtered.length === 1 ? 'Design' : 'Designs'}
              </span>
              <select
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort collection"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="filter-pills">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`filter-pill ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '70px 24px',
              border: '1px solid rgba(200,169,107,0.18)',
              background: 'var(--bg-card)',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.8rem',
                color: 'var(--cream)',
                marginBottom: 10,
              }}
            >
              No matching coats found
            </p>
            <p style={{ color: 'var(--muted)', fontSize: '0.84rem', marginBottom: 22 }}>
              Try clearing your search filter or commission a completely custom coat in our
              Atelier.
            </p>
            <button
              className="btn-outline"
              onClick={() => {
                setCategory('All');
                setSearchQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {filtered.map((coat) => (
              <ProductCard key={coat.id} coat={coat} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
