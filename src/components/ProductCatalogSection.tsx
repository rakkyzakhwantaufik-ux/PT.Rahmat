"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig, ProductItem } from "@/config/site";
import {
  ShoppingBag,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  MessageCircle,
  Tag,
  SlidersHorizontal,
} from "lucide-react";

export default function ProductCatalogSection() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const categories = [
    "Semua",
    "Commercial Display",
    "HVAC & Tata Udara",
    "Audio-Visual Meeting",
    "Smart Office & IoT",
  ];

  const filteredProducts =
    activeCategory === "Semua"
      ? siteConfig.products
      : siteConfig.products.filter((p) => p.category === activeCategory);

  return (
    <section id="catalog" className="py-20 bg-surface scroll-mt-20 border-t border-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-container/80 text-secondary border border-secondary/15 text-xs font-bold mb-3">
            <Tag className="w-3.5 h-3.5 text-primary" />
            <span>Katalog Perangkat &amp; Transparansi Harga Resmi</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-secondary tracking-tight">
            Katalog Perangkat &amp; Item Elektronik
          </h2>

          <p className="text-sm sm:text-base text-secondary-muted mt-3 leading-relaxed">
            Eksplorasi lini perangkat elektronik komersial bergaransi resmi ATPM. Lihat spesifikasi, harga satuan resmi, serta buat tiket pemesanan langsung dengan pembayaran tanda jadi QRIS.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-white shadow-md shadow-primary/20 scale-105"
                    : "bg-white text-secondary-muted hover:text-secondary hover:bg-surface-subdued border border-secondary/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const waQuery = encodeURIComponent(
              `Halo Admin ${siteConfig.name}, saya tertarik dengan produk ${product.name} (Rp ${product.unitPrice.toLocaleString(
                "id-ID"
              )}). Mohon info ketersediaan stok & jadwal surveinya.`
            );

            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-secondary/15 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Visual Illustration & Badges Container */}
                  <div className="relative aspect-[4/3] bg-gradient-to-b from-surface-subdued to-surface p-6 flex items-center justify-center border-b border-secondary/10 overflow-hidden">
                    <div className="relative w-full h-full group-hover:scale-105 transition-transform duration-300">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-contain"
                      />
                    </div>

                    {/* Brand Pill */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-lg bg-secondary/90 backdrop-blur-md text-white text-[11px] font-extrabold tracking-wide shadow-sm">
                        {product.brand}
                      </span>
                    </div>

                    {/* Status Pill */}
                    <div className="absolute top-4 right-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-100/90 text-emerald-800 text-[10px] font-bold border border-emerald-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                        <span>{product.stockStatus}</span>
                      </span>
                    </div>
                  </div>

                  {/* Product Details Body */}
                  <div className="p-6">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-primary block mb-1">
                      {product.category}
                    </span>

                    <h3 className="text-base font-bold text-secondary group-hover:text-primary transition-colors leading-snug">
                      {product.name}
                    </h3>

                    <p className="text-xs text-secondary-muted mt-2 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    {/* Key Specs Checklist */}
                    <div className="mt-4 pt-4 border-t border-secondary/10 space-y-2">
                      <span className="text-[11px] font-bold text-secondary block">
                        Spesifikasi Utama:
                      </span>
                      <ul className="space-y-1.5">
                        {product.specs.map((spec, sIdx) => (
                          <li
                            key={sIdx}
                            className="flex items-start gap-2 text-[11px] text-secondary-muted"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Price Strip & Actions Footer */}
                <div className="p-6 pt-0">
                  <div className="p-4 rounded-xl bg-surface-subdued border border-secondary/10 mb-4 flex items-baseline justify-between">
                    <div>
                      <span className="text-[10px] text-secondary-muted uppercase tracking-wider font-semibold block">
                        Harga Unit Resmi
                      </span>
                      <span className="text-lg font-extrabold text-secondary">
                        Rp {product.unitPrice.toLocaleString("id-ID")}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-secondary-muted uppercase tracking-wider font-semibold block">
                        Tanda Jadi QRIS
                      </span>
                      <span className="text-xs font-bold text-primary">
                        DP Rp {product.depositAmount.toLocaleString("id-ID")}
                      </span>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href={`/order?item=${product.id}`}
                      className="py-2.5 px-3 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
                    >
                      <span>Pesan Item</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsappNumberOnly}?text=${waQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-3 rounded-xl bg-white hover:bg-surface-subdued text-secondary text-xs font-semibold border border-secondary/15 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Tanya via WA</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Guarantee Strip */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-secondary/15 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary-container text-primary flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-secondary">
                Butuh Perangkat Khusus di Luar Katalog Ini?
              </h4>
              <p className="text-[11px] sm:text-xs text-secondary-muted">
                Kami melayani pengadaan kustom langsung dari prinsipal resmi ATPM untuk proyek skala menengah hingga besar (B2B/BUMN).
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="shrink-0 px-5 py-2.5 rounded-xl bg-secondary hover:bg-secondary-dark text-white text-xs font-bold transition-all shadow-sm"
          >
            Konsultasi Pengadaan Kustom
          </a>
        </div>
      </div>
    </section>
  );
}

