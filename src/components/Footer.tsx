import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Phone, Mail, MapPin, Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-secondary text-white pt-16 pb-12 border-t border-secondary-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & About Column */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="relative h-10 w-44">
              <Image
                src={siteConfig.logo}
                alt={`Logo ${siteConfig.name}`}
                width={180}
                height={44}
                className="object-contain h-full w-auto brightness-0 invert"
              />
            </div>
            <p className="text-xs sm:text-sm text-white/70 max-w-sm leading-relaxed">
              {siteConfig.legalName} adalah mitra resmi distribusi perangkat teknologi, perlengkapan audio-visual korporat, serta otomasi cerdas bergaransi nasional sejak {siteConfig.establishedYear}.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-primary-light font-semibold bg-white/5 px-3 py-1.5 rounded-lg w-fit border border-white/10">
              <Shield className="w-4 h-4 text-primary-light" />
              <span>Official Distributor &amp; Authorized Service Provider</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Navigasi Halaman
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-white/70">
              {siteConfig.navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-primary-light transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/login" className="hover:text-primary-light transition-colors">
                  Portal Masuk Karyawan &amp; Klien
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Address Column */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Pusat Pelayanan &amp; Showroom
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-white/70">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary-light shrink-0 mt-0.5" />
                <span>{siteConfig.contact.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary-light shrink-0" />
                <span>WhatsApp: {siteConfig.contact.whatsapp}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-primary-light shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© 2026 {siteConfig.legalName}. Hak cipta dilindungi undang-undang.</p>
          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-white transition-colors">
              Kebijakan Privasi
            </a>
            <a href="#services" className="hover:text-white transition-colors">
              Syarat &amp; Ketentuan
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Garansi Resmi
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

