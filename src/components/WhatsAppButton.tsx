import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '../utils/whatsapp';

const WhatsAppButton = () => {
  return (
    <a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#128C7E] transition-all duration-300 hover:scale-110 flex items-center gap-2 vintage-button border-none"
      aria-label="Programare WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="hidden md:inline">Programează-te</span>
    </a>
  );
};

export default WhatsAppButton;