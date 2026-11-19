"use client";

import { siteConfig } from "@/config/site";
import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  const message = encodeURIComponent(
    `Halo ${siteConfig.name}, saya ingin berkonsultasi mengenai pengadaan perangkat elektronik & solusi teknologi untuk perusahaan saya.`
  );
  const waUrl = `https://wa.me/${siteConfig.contact.whatsappNumberOnly}?text=${message}`;

  return (
    <aside
      aria-label="Kontak Cepat WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 group"
    >
      {/* Tooltip Pill */}
      <div className="hidden sm:flex items-center gap-2 bg-secondary text-white px-3.5 py-2 rounded-xl text-xs font-semibold shadow-xl border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none translate-x-2 group-hover:translate-x-0">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        <span>Chat Tim Sales {siteConfig.name}</span>
      </div>

      {/* Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hubungi PT. Rahmat via WhatsApp"
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-300"
      >
        <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
        {/* Pulse Ring */}
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white animate-pulse" />
      </a>
    </aside>
  );
}

