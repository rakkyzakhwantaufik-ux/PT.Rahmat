"use client";

import { useState } from "react";
import { siteConfig, PortfolioItem } from "@/config/site";
import { FolderGit2, CheckCircle2, ArrowRight, Building, Sparkles } from "lucide-react";

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const categories = ["Semua", "Audio-Visual Enterprise", "Smart Office & IoT", "Pusat Servis & SLA"];

  const filteredItems =
    activeCategory === "Semua"
      ? siteConfig.portfolio
      : siteConfig.portfolio.filter((item) => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="flex flex-col gap-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/60 text-secondary w-fit text-xs font-bold uppercase tracking-wider font-data">
              <FolderGit2 className="w-4 h-4 text-primary" />
              <span>Rekam Jejak &amp; Implementasi</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-secondary tracking-tight">
              Portofolio Proyek &amp; Klien Terpercaya
            </h2>
            <p className="text-sm sm:text-base text-secondary-muted mt-1 leading-relaxed">
              Mewujudkan efisiensi bisnis korporat, BUMN, perhotelan, hingga institusi kesehatan melalui instalasi teknologi perangkat keras terdepan.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors shrink-0"
          >
            <span>Konsultasikan Proyek Perusahaan Anda</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeCategory === cat
                  ? "bg-secondary text-white shadow-sm"
                  : "bg-white text-secondary-muted hover:text-secondary hover:bg-surface-subdued border border-secondary/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredItems.map((item: PortfolioItem) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-secondary/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Top Meta Strip */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-secondary-container/50 text-secondary">
                    {item.category}
                  </span>
                  <span className="text-xs font-mono text-secondary-muted font-semibold">
                    {item.year}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-bold text-secondary group-hover:text-primary transition-colors mb-2">
                  {item.title}
                </h3>

                {/* Client Name */}
                <div className="flex items-center gap-2 text-xs font-medium text-secondary-muted mb-4">
                  <Building className="w-4 h-4 text-primary shrink-0" />
                  <span>Klien: <strong>{item.client}</strong></span>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-secondary-muted leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* Stats Highlight Pill */}
              <div className="pt-4 border-t border-secondary/10 flex items-center justify-between">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary bg-primary/5 px-3 py-1.5 rounded-lg border border-primary/15">
                  <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>{item.stats}</span>
                </div>

                <a
                  href="#contact"
                  className="text-xs font-bold text-secondary-muted group-hover:text-primary transition-colors inline-flex items-center gap-1"
                >
                  <span>Detail Solusi</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

