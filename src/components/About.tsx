import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Wrench, CheckCircle2, Target, Eye, ShieldCheck } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-surface-subdued border-t border-b border-secondary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-2 mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-widest text-primary font-bold">
            Tentang Kami • Profil Korporasi
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-secondary tracking-tight">
            Mengenal Lebih Dekat {siteConfig.name}
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full mt-1" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Image with Floating Lab Badge */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-2xl overflow-hidden shadow-xl bg-white border border-secondary/10">
              <div className="relative h-[360px] sm:h-[440px] w-full">
                <Image
                  src={siteConfig.aboutImage}
                  alt="Tim Teknisi Ahli PT. Rahmat Sedang Menganalisis Komponen Elektronik Berstandar Industri"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            {/* Overlapping Badge */}
            <div className="sm:absolute -bottom-6 -right-6 mt-4 sm:mt-0 bg-secondary text-white p-5 rounded-2xl shadow-xl max-w-sm border border-secondary-muted/20">
              <div className="flex items-center gap-2 text-primary-light mb-1.5">
                <Wrench className="w-5 h-5 text-primary-light" />
                <span className="font-bold text-sm">Certified Engineering Lab</span>
              </div>
              <p className="text-xs text-white/80 leading-relaxed">
                Fasilitas uji kalibrasi terstandarisasi dan teknisi bersertifikasi prinsipal internasional dengan suku cadang original bergaransi resmi.
              </p>
            </div>
          </div>

          {/* Right Column: Narrative, Vision, Mission */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <h3 className="text-xl sm:text-2xl font-bold text-secondary">
              Dedikasi 25 Tahun Membangun Kepercayaan Ekosistem Elektronik Indonesia
            </h3>

            <p className="text-base text-secondary-muted leading-relaxed">
              Berdiri sejak {siteConfig.establishedYear}, {siteConfig.legalName} telah berkembang menjadi salah satu pilar distribusi dan integrasi sistem elektronik terkemuka di tanah air. Kami menjembatani inovasi brand global terpercaya dengan kebutuhan korporat, institusi pendidikan, instansi pemerintah, dan jutaan keluarga Indonesia.
            </p>

            {/* Vision & Mission Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-white p-5 rounded-xl border border-secondary/10 shadow-sm flex flex-col gap-2">
                <div className="flex items-center gap-2 text-primary font-bold text-sm">
                  <Eye className="w-5 h-5" />
                  <span>Visi Kami</span>
                </div>
                <p className="text-xs sm:text-sm text-secondary-muted leading-relaxed">
                  Menjadi penyedia solusi elektronik dan infrastruktur cerdas paling tepercaya, inovatif, dan berdaya saing global di Indonesia.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-secondary/10 shadow-sm flex flex-col gap-2">
                <div className="flex items-center gap-2 text-primary font-bold text-sm">
                  <Target className="w-5 h-5" />
                  <span>Misi Kami</span>
                </div>
                <p className="text-xs sm:text-sm text-secondary-muted leading-relaxed">
                  Menjamin keaslian produk, mempercepat pemulihan teknis lewat SLA ketat, dan memberikan efisiensi biaya nyata bagi setiap klien.
                </p>
              </div>
            </div>

            {/* Core Values checklist */}
            <div className="flex flex-col gap-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-secondary">
                  <strong className="font-semibold text-secondary">Jaminan Legalitas &amp; Garansi Resmi:</strong> Setiap unit terdaftar pada database prinsipal resmi tanpa kompromi produk paralel impor atau rekondisi.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-secondary">
                  <strong className="font-semibold text-secondary">Dukungan End-to-End:</strong> Dari tahap perancangan teknis, pengadaan massal, instalasi di lokasi, hingga perawatan berkala.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm text-secondary">
                  <strong className="font-semibold text-secondary">Jejaring Servis Tersebar:</strong> Ketersediaan service point dan suku cadang siap kirim ke berbagai pelosok nusantara.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

