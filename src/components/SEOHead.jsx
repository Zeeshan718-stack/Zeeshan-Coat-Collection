import { useEffect } from 'react';
import { useStore } from '../context/StoreContext';

const DEFAULT_TITLE = "ZEESHAN — Luxury Men's Winter Coats & Custom Velvet Coats";
const DEFAULT_DESC =
  "Shop ZEESHAN for luxury men's winter dress coats, bespoke velvet evening coats, long formal cashmere overcoats, classic black, dark brown, and charcoal coats. Made-to-measure custom coat tailoring with worldwide courier.";

export default function SEOHead() {
  const { selectedProduct } = useStore();

  useEffect(() => {
    const descTag = document.querySelector('meta[name="description"]');
    if (selectedProduct) {
      document.title = `${selectedProduct.name} | ZEESHAN ${selectedProduct.coatType}`;
      if (descTag) {
        descTag.setAttribute(
          'content',
          `${selectedProduct.name} by ZEESHAN — ${selectedProduct.description} Fabric: ${selectedProduct.fabric}. Price: $${selectedProduct.price}.`
        );
      }
    } else {
      document.title = DEFAULT_TITLE;
      if (descTag) descTag.setAttribute('content', DEFAULT_DESC);
    }
  }, [selectedProduct]);

  return null;
}
