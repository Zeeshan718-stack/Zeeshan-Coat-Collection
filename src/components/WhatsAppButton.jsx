import React from 'react';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '923114746202';
const DEFAULT_MESSAGE = encodeURIComponent(
  'Hello ZEESHAN Atelier, I would like to inquire about your luxury winter coats and custom orders.'
);

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${DEFAULT_MESSAGE}`}
      target="_blank"
      rel="noreferrer"
      className="floating-whatsapp"
      aria-label="Chat with ZEESHAN on WhatsApp (03114746202)"
      title="WhatsApp: 03114746202"
    >
      <span className="floating-whatsapp-pulse" aria-hidden="true" />
      <MessageCircle size={22} />
      <span className="floating-whatsapp-label">WhatsApp</span>
    </a>
  );
}
