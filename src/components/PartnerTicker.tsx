import { siteConfig } from "@/config/site";
import { Award, ShieldCheck } from "lucide-react";

export default function PartnerTicker() {
  return (
    <section className="py-12 bg-surface-subdued/80 border-b border-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-secondary/10 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <Award className="w-5 h-5 text-primary" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-primary font-bold block font-data">
                Otoritas &amp; Legalitas Resmi
              </span>
              <h3 className="text-base font-bold text-secondary">
                Kemitraan Prinsipal &amp; Distributor Resmi Global
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-secondary-muted font-medium bg-white px-3.5 py-1.5 rounded-full border border-secondary/10 shadow-sm">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>100% Produk Original Bergaransi ATPM</span>
          </div>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4">
          {siteConfig.partners.map((partner, idx) => (
            <div
              key={idx}
              className="bg-white p-3.5 rounded-xl border border-secondary/10 shadow-sm flex flex-col items-center justify-center text-center hover:shadow-md hover:border-primary/40 transition-all duration-200 group"
            >
              <span className="font-extrabold text-sm sm:text-base text-secondary group-hover:text-primary transition-colors tracking-tight">
                {partner.name}
              </span>
              <span className="text-[10px] text-secondary-muted mt-1 leading-tight line-clamp-1">
                {partner.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

