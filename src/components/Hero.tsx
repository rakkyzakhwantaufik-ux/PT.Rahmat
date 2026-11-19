import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ShieldCheck, Award, Truck, ArrowRight, Handshake, MapPin, QrCode } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-gradient-to-b from-white via-surface to-surface">
      {/* Ambient background glow accents */}
      <div className="absolute top-10 right-0 w-96 h-96 bg-primary-fixed/30 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute top-1/2 -left-20 w-80 h-80 bg-secondary-container/40 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Top Tagline Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-container/70 text-secondary w-fit border border-secondary/10">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs uppercase tracking-wider font-semibold font-data">
                Distributor Resmi &amp; Solusi Teknologi Korporat
              </span>
            </div>

            {/* Hero Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-secondary tracking-tight leading-tight">
              Menghadirkan Solusi Elektronik{" "}
              <span className="text-primary underline decoration-primary-light/50 decoration-wavy decoration-2">
                Cerdas &amp; Terpercaya
              </span>{" "}
              untuk Indonesia
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-secondary-muted max-w-2xl leading-relaxed">
              {siteConfig.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/order"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold bg-primary text-white hover:bg-primary-dark transition-all duration-200 shadow-md shadow-primary/20 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                <QrCode className="w-5 h-5" />
                <span>Pesan Layanan &amp; QRIS</span>
              </Link>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold bg-white text-secondary hover:bg-surface-subdued border border-secondary/15 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <Handshake className="w-5 h-5 text-primary" />
                <span>Konsultasi B2B &amp; Pengadaan</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-secondary/10">
              <div className="flex items-center gap-2 text-secondary-muted text-sm font-medium">
                <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
                <span>100% Produk Original</span>
              </div>
              <div className="flex items-center gap-2 text-secondary-muted text-sm font-medium">
                <Award className="w-5 h-5 text-primary shrink-0" />
                <span>Garansi Resmi Terdaftar</span>
              </div>
              <div className="flex items-center gap-2 text-secondary-muted text-sm font-medium">
                <Truck className="w-5 h-5 text-primary shrink-0" />
                <span>Distribusi Nasional</span>
              </div>
            </div>
          </div>

          {/* Right Showcase Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-surface-subdued border border-secondary/10 group">
              <div className="relative h-[360px] sm:h-[440px] w-full">
                <Image
                  src={siteConfig.heroImage}
                  alt="Flagship Showroom PT. Rahmat"
                  fill
                  priority
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Glass Overlay Card */}
              <div className="absolute bottom-4 left-4 right-4 bg-secondary/85 backdrop-blur-md p-4 rounded-xl text-white flex items-center justify-between border border-white/10 shadow-lg">
                <div>
                  <span className="text-xs uppercase tracking-wider text-primary-light font-bold block">
                    Experience Center
                  </span>
                  <span className="text-base font-bold text-white">
                    Flagship Experience &amp; Tech Center
                  </span>
                </div>
                <a
                  href="#contact"
                  className="w-10 h-10 rounded-full bg-primary hover:bg-primary-dark text-white flex items-center justify-center transition-colors shadow"
                  aria-label="Lihat lokasi showroom di peta"
                >
                  <MapPin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Counter Strip */}
        <div className="mt-16 bg-white rounded-2xl p-6 sm:p-8 border border-secondary/10 shadow-sm">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y lg:divide-y-0 lg:divide-x divide-secondary/10">
            {siteConfig.stats.map((stat, idx) => (
              <div key={idx} className={`flex flex-col gap-1 ${idx > 0 ? "pt-4 lg:pt-0 lg:pl-6" : ""}`}>
                <span className="text-3xl sm:text-4xl font-extrabold text-primary tracking-tight font-data">
                  {stat.value}
                </span>
                <span className="text-sm sm:text-base font-bold text-secondary">
                  {stat.label}
                </span>
                <span className="text-xs sm:text-sm text-secondary-muted">
                  {stat.sublabel}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

