import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { INITIAL_COATS } from '../data/coats';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  coats: 'zeeshan_coats_v1',
  cart: 'zeeshan_cart_v1',
  orders: 'zeeshan_orders_v1',
  customOrders: 'zeeshan_custom_orders_v1',
  inquiries: 'zeeshan_inquiries_v1',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [coats, setCoats] = useState(() => readStorage(STORAGE_KEYS.coats, INITIAL_COATS));
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.cart, []));
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.orders, []));
  const [customOrders, setCustomOrders] = useState(() =>
    readStorage(STORAGE_KEYS.customOrders, [])
  );
  const [inquiries, setInquiries] = useState(() => readStorage(STORAGE_KEYS.inquiries, []));

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [customizeSeed, setCustomizeSeed] = useState(null);
  const [contactSeed, setContactSeed] = useState(null);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.coats, JSON.stringify(coats));
    } catch {
      // Ignore storage quota errors (e.g., very large uploaded data URLs)
    }
  }, [coats]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.customOrders, JSON.stringify(customOrders));
    } catch {
      // ignore
    }
  }, [customOrders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.inquiries, JSON.stringify(inquiries));
    } catch {
      // ignore
    }
  }, [inquiries]);

  const showToast = useCallback((message) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const addToCart = useCallback(
    (coat, selectedColor, selectedSize = 'L') => {
      if (coat.soldOut) {
        showToast('This exclusive design has been sold out.');
        return;
      }
      const colorName = selectedColor?.name || coat.colors?.[0]?.name || 'Obsidian Black';
      const cartKey = `${coat.id}-${colorName}-${selectedSize}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.cartKey === cartKey);
        if (existing) {
          return prev.map((item) =>
            item.cartKey === cartKey ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [
          ...prev,
          {
            cartKey,
            id: coat.id,
            name: coat.name,
            price: coat.price,
            image: coat.image,
            color: colorName,
            size: selectedSize,
            qty: 1,
          },
        ];
      });
      showToast(`Added "${coat.name}" to your bag.`);
      setIsCartOpen(true);
    },
    [showToast]
  );

  const updateCartQty = useCallback((cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.cartKey === cartKey ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeFromCart = useCallback((cartKey) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }, []);

  const placeOrder = useCallback(
    (customerInfo) => {
      const orderId = `ZSH-${Math.floor(100000 + Math.random() * 900000)}`;
      const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
      const newOrder = {
        id: orderId,
        createdAt: new Date().toISOString(),
        customer: customerInfo,
        items: cart,
        total: subtotal,
        status: 'Confirmed',
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      showToast(`Order ${orderId} confirmed.`);
      return newOrder;
    },
    [cart, showToast]
  );

  const submitCustomOrder = useCallback(
    (customOrder) => {
      const refId = `BESP-${Math.floor(10000 + Math.random() * 90000)}`;
      const entry = {
        id: refId,
        createdAt: new Date().toISOString(),
        ...customOrder,
      };
      setCustomOrders((prev) => [entry, ...prev]);
      showToast(`Custom order ${refId} submitted to the Atelier.`);
      return entry;
    },
    [showToast]
  );

  const submitInquiry = useCallback(
    (inquiry) => {
      const entry = {
        id: `INQ-${Date.now().toString().slice(-5)}`,
        createdAt: new Date().toISOString(),
        ...inquiry,
      };
      setInquiries((prev) => [entry, ...prev]);
      showToast('Thank you. Our concierge will respond shortly.');
      return entry;
    },
    [showToast]
  );

  // Admin Product Management actions
  const addCoat = useCallback(
    (coatData) => {
      const newCoat = {
        id: `zsh-${Date.now().toString().slice(-6)}`,
        sizes: ['S', 'M', 'L', 'XL', 'XXL', 'Custom'],
        colors:
          coatData.colors && coatData.colors.length > 0
            ? coatData.colors
            : [
                { name: 'Obsidian Black', hex: '#121212' },
                { name: 'Dark Espresso', hex: '#3B2418' },
              ],
        tags: [coatData.category, coatData.coatType === 'Velvet Coat' ? 'Velvet Coats' : 'Winter Dress Coats'],
        badge: coatData.soldOut ? 'Archive Piece' : coatData.badge || 'New Arrival',
        edition: coatData.soldOut ? 'Sold Out Edition' : 'AW26 Atelier Addition',
        ...coatData,
      };
      setCoats((prev) => [newCoat, ...prev]);
      showToast(`"${newCoat.name}" added to ZEESHAN.`);
    },
    [showToast]
  );

  const updateCoat = useCallback(
    (id, updates) => {
      setCoats((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
      showToast('Product updated.');
    },
    [showToast]
  );

  const toggleSoldOut = useCallback(
    (id) => {
      setCoats((prev) =>
        prev.map((c) => {
          if (c.id !== id) return c;
          const nextSoldOut = !c.soldOut;
          showToast(
            nextSoldOut
              ? `"${c.name}" moved to Sold-Out Collection.`
              : `"${c.name}" restored to Available Collection.`
          );
          return {
            ...c,
            soldOut: nextSoldOut,
            badge: nextSoldOut ? 'Archive Piece' : 'Available',
          };
        })
      );
    },
    [showToast]
  );

  const deleteCoat = useCallback(
    (id) => {
      setCoats((prev) => prev.filter((c) => c.id !== id));
      showToast('Coat removed from catalog.');
    },
    [showToast]
  );

  const resetCatalog = useCallback(() => {
    setCoats(INITIAL_COATS);
    showToast('Catalog reset to curated demo collection.');
  }, [showToast]);

  const navigateToCustomize = useCallback((coat = null, isSimilarRequest = false) => {
    setCustomizeSeed({
      coat,
      isSimilarRequest,
      nonce: Date.now(),
    });
    setSelectedProduct(null);
    const el = document.getElementById('customize');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const navigateToContact = useCallback((subject = 'Custom Order Inquiry', reference = '') => {
    setContactSeed({ subject, reference, nonce: Date.now() });
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <StoreContext.Provider
      value={{
        coats,
        cart,
        cartCount,
        cartSubtotal,
        orders,
        customOrders,
        inquiries,
        isCartOpen,
        setIsCartOpen,
        isAdminOpen,
        setIsAdminOpen,
        selectedProduct,
        setSelectedProduct,
        customizeSeed,
        contactSeed,
        toasts,
        showToast,
        addToCart,
        updateCartQty,
        removeFromCart,
        placeOrder,
        submitCustomOrder,
        submitInquiry,
        addCoat,
        updateCoat,
        toggleSoldOut,
        deleteCoat,
        resetCatalog,
        navigateToCustomize,
        navigateToContact,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
