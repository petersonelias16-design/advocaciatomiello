import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-full shadow-lg hover:bg-green-700 transition-all duration-300 hover:scale-105 animate-bounce-slow"
      aria-label="Falar no WhatsApp"
    >
      <MessageCircle size={24} />
      <span className="font-semibold hidden md:inline">Falar com Advogado</span>
    </a>
  );
};

export default FloatingWhatsApp;