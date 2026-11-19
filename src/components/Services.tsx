import { siteConfig } from "@/config/site";
import { Tv, Projector, Building2, Wrench, Check, ArrowRight } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Tv,
  Projector,
  Building2,
  Wrench,
};

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-xs uppercase tracking-widest text-primary font-bold">
              Portofolio Layanan • Solusi Menyeluruh
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-secondary tracking-tight">
              Solusi Elektronik Terpadu untuk Kebutuhan Retail &amp; Korporat
            </h2>
            <p className="text-sm sm:text-base text-secondary-muted mt-1">
              Dari pengadaan perangkat rumah tangga hingga instalasi sistem kontrol otomasi gedung skala besar, kami menghadirkan standar mutu terbaik.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors shrink-0"
          >
            <span>Butuh solusi kustom? Hubungi kami</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteConfig.services.map((service) => {
            const Icon = iconMap[service.icon] || Tv;
            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-6 border border-secondary/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Icon & Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-secondary-container/60 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-surface-subdued text-secondary-muted group-hover:bg-primary-fixed group-hover:text-secondary transition-colors">
                      {service.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-secondary group-hover:text-primary transition-colors mb-2">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-secondary-muted leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Feature Checklist */}
                  <ul className="space-y-2 mb-6 pt-4 border-t border-secondary/10">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-secondary">
                        <Check className="w-4 h-4 text-primary shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Card Action */}
                <a
                  href="#contact"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold text-secondary bg-surface-subdued hover:bg-primary hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <span>Minta Penawaran</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

