
import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppFloating: React.FC = () => {
  const whatsappNumber = "6285156510756"; // Diperbarui ke nomor terbaru Ganesa Mas
  const message = "Halo Ganesa Mas, saya ingin bertanya mengenai koleksi buku/alat tulis.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a 
      href={whatsappUrl} 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[90] bg-[#F58220] text-white p-4 rounded-full shadow-2xl hover:bg-[#e0761d] transition-all duration-300 group flex items-center space-x-0 hover:space-x-3 overflow-hidden"
    >
      <div className="max-w-0 group-hover:max-w-xs transition-all duration-500 ease-in-out overflow-hidden whitespace-nowrap">
        <span className="text-xs font-black uppercase tracking-widest pl-2">Hubungi Ganesa Mas</span>
      </div>
      <MessageCircle size={24} className="group-hover:rotate-12 transition-transform" />
    </a>
  );
};

export default WhatsAppFloating;
