"use client";

import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
  const baseWhatsappUrl = "https://wa.me/message/L4OD3BMDLVVUO1";
  const message = "Hi RangRasiya! 👋 I'm interested in your Chaniya Choli collection. Could you please help me with the available options, sizes, and booking process? Thank you!";
  const whatsappUrl = `${baseWhatsappUrl}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} fill="currentColor" />
    </a>
  );
};

export default WhatsAppButton;