import React, { useState, useEffect } from 'react';
import { ShoppingBag, SlidersHorizontal, Menu, X, Search } from 'lucide-react';
import BrandMark from './BrandMark';
import { useStore } from '../context/StoreContext';

const NAV_ITEMS = [
  { label: 'Collection', href: '#collection' },
  { label: 'Sold-Out Archive', href: '#archive' },
  { label: 'Customize', href: '#customize' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { cartCount, setIsCartOpen, setIsAdminOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSearchJump = () => {
    setMobileOpen(false);
    const el = document.getElementById('collection-search');
    const section = document.getElementById('collection');
    if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => el?.focus(), 550);
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <BrandMark onClick={() => scrollTo('top')} />

          <nav className="nav-links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.href);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              className="icon-btn"
              onClick={handleSearchJump}
              aria-label="Search collection"
              title="Search collection"
            >
              <Search size={15} />
            </button>

            <button
              className="icon-btn"
              onClick={() => setIsAdminOpen(true)}
              aria-label="Product Management Dashboard"
              title="Manage Products"
            >
              <SlidersHorizontal size={15} />
              <span className="admin-label">Manage</span>
            </button>

            <button
              className="icon-btn"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open shopping bag"
              title="Shopping Bag"
            >
              <ShoppingBag size={15} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>

            <button
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={17} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <>
          <div className="mobile-drawer-overlay" onClick={() => setMobileOpen(false)} />
          <aside className="mobile-drawer">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <BrandMark subtitle="LUXURY OUTERWEAR" onClick={() => scrollTo('top')} />
              <button className="icon-btn" onClick={() => setMobileOpen(false)} aria-label="Close">
                <X size={16} />
              </button>
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
                paddingTop: 20,
                borderTop: '1px solid rgba(200,169,107,0.18)',
              }}
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.href);
                  }}
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.65rem',
                    color: 'var(--cream)',
                    letterSpacing: '0.06em',
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button
                className="btn-gold"
                onClick={() => {
                  setMobileOpen(false);
                  scrollTo('#customize');
                }}
              >
                Customize Your Coat
              </button>
              <button
                className="btn-outline"
                onClick={() => {
                  setMobileOpen(false);
                  setIsAdminOpen(true);
                }}
              >
                <SlidersHorizontal size={14} /> Manage Catalog
              </button>
            </div>
          </aside>
        </>
      )}
    </>
  );
}
