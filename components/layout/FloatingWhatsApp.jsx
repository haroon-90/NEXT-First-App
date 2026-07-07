'use client';

import { MessageCircle } from 'lucide-react';
import siteConfig from '@/site-config.json';

export default function FloatingWhatsApp() {
  const message = encodeURIComponent('سلام، میں آپ کی خدمات کے بارے میں مزید جاننا چاہتا ہوں۔');
  const waUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${message}`;

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg shadow-[#25D366]/40 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-[#25D366]/50 group"
      aria-label="WhatsApp"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring" />
      <MessageCircle className="w-7 h-7 text-white relative z-10" fill="white" />
    </a>
  );
}
