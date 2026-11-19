import { siteConfig } from "@/config/site";
import {
  TableProperties,
  ShieldCheck,
  Tv,
  Projector,
  Building2,
  Wrench,
  CheckCircle2,
  ArrowRight,
  HelpCircle,
} from "lucide-react";

export default function SpecificationTable() {
  return (
    <section id="specifications" className="py-20 lg:py-28 bg-white border-t border-b border-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="flex flex-col gap-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/60 text-secondary w-fit text-xs font-bold uppercase tracking-wider font-data">
              <TableProperties className="w-4 h-4 text-primary" />
              <span>Matriks Penjelasan &amp; Komparasi</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-secondary tracking-tight">
              Tabel Standar Layanan, Garansi &amp; Komitmen Teknis
            </h2>
            <p className="text-sm sm:text-base text-secondary-muted mt-1 leading-relaxed">
              Panduan transparansi komprehensif mengenai cakupan garansi, respon SLA teknisi, ketersediaan unit cadangan, serta sertifikasi resmi di seluruh pilar solusi {siteConfig.name}.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white hover:bg-primary-dark font-semibold text-xs sm:text-sm shadow-sm transition-all shrink-0 focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <span>Konsultasi Kebutuhan B2B</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Responsive Table Container */}
        <div className="bg-surface rounded-2xl border border-secondary/15 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[760px]">
              {/* Table Head */}
              <thead>
                <tr className="bg-secondary text-white divide-x divide-white/10 text-xs uppercase font-bold tracking-wider">
                  <th scope="col" className="p-4 sm:p-5 w-[28%] bg-secondary">
                    <span className="flex items-center gap-2 text-primary-light">
                      <HelpCircle className="w-4 h-4" />
                      <span>Parameter / Kriteria</span>
                    </span>
                  </th>

                  <th scope="col" className="p-4 sm:p-5 w-[18%]">
                    <div className="flex items-center gap-2">
                      <Tv className="w-4 h-4 text-primary-light shrink-0" />
                      <div>
                        <span className="block text-white">Elektronik Retail</span>
                        <span className="text-[10px] text-white/60 font-normal lowercase">Konsumen</span>
                      </div>
                    </div>
                  </th>

                  <th scope="col" className="p-4 sm:p-5 w-[18%]">
                    <div className="flex items-center gap-2">
                      <Projector className="w-4 h-4 text-primary-light shrink-0" />
                      <div>
                        <span className="block text-white">Audio-Visual</span>
                        <span className="text-[10px] text-white/60 font-normal lowercase">Enterprise B2B</span>
                      </div>
                    </div>
                  </th>

                  <th scope="col" className="p-4 sm:p-5 w-[18%]">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-primary-light shrink-0" />
                      <div>
                        <span className="block text-white">Smart Office</span>
                        <span className="text-[10px] text-white/60 font-normal lowercase">Otomasi IoT</span>
                      </div>
                    </div>
                  </th>

                  <th scope="col" className="p-4 sm:p-5 w-[18%] bg-primary/20 border-l-2 border-primary">
                    <div className="flex items-center gap-2">
                      <Wrench className="w-4 h-4 text-primary-fixed shrink-0" />
                      <div>
                        <span className="block text-primary-fixed font-extrabold">Servis &amp; SLA</span>
                        <span className="text-[10px] text-white/80 font-normal lowercase">Prioritas Korporat</span>
                      </div>
                    </div>
                  </th>
                </tr>
              </thead>

              {/* Table Body (Zebra striped) */}
              <tbody className="divide-y divide-secondary/10 text-xs sm:text-sm text-secondary">
                {siteConfig.matrixComparison.map((row, idx) => {
                  const isEven = idx % 2 === 0;
                  const rowBg = isEven ? "bg-white" : "bg-surface-subdued/70";

                  return (
                    <tr
                      key={idx}
                      className={`${rowBg} hover:bg-secondary-container/30 transition-colors divide-x divide-secondary/10`}
                    >
                      {/* Parameter column */}
                      <td className="p-4 sm:p-5 font-semibold text-secondary">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-bold text-secondary text-xs sm:text-sm flex items-center gap-1.5">
                            {row.highlight && (
                              <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                            )}
                            <span>{row.parameter}</span>
                          </span>
                          <span className="text-[11px] text-secondary-muted font-normal leading-relaxed">
                            {row.detail}
                          </span>
                        </div>
                      </td>

                      {/* Consumer Retail */}
                      <td className="p-4 sm:p-5 font-data text-xs sm:text-sm text-secondary">
                        <div className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-primary/70 shrink-0 mt-0.5" />
                          <span>{row.consumerRetail}</span>
                        </div>
                      </td>

                      {/* Enterprise B2B */}
                      <td className="p-4 sm:p-5 font-data text-xs sm:text-sm text-secondary">
                        <div className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span className="font-medium">{row.enterpriseB2B}</span>
                        </div>
                      </td>

                      {/* Smart Automation */}
                      <td className="p-4 sm:p-5 font-data text-xs sm:text-sm text-secondary">
                        <div className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{row.smartAutomation}</span>
                        </div>
                      </td>

                      {/* Maintenance SLA (Highlight Column) */}
                      <td className="p-4 sm:p-5 font-data text-xs sm:text-sm text-secondary bg-primary/5 font-semibold border-l-2 border-primary/40">
                        <div className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span className="text-primary-dark font-bold">{row.maintenanceSla}</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Table Bottom Highlights Strip */}
          <div className="p-4 sm:p-6 bg-surface-subdued border-t border-secondary/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center shrink-0 shadow-sm">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <p className="text-xs text-secondary-muted leading-relaxed">
                <strong className="text-secondary font-semibold">100% Terverifikasi Resmi:</strong> Seluruh suku cadang dan perangkat bersumber langsung dari agen tunggal pemegang merk (ATPM) berstandar internasional.
              </p>
            </div>

            <a
              href="#contact"
              className="text-xs font-bold text-primary hover:text-primary-dark hover:underline inline-flex items-center gap-1 shrink-0"
            >
              <span>Minta Dokumen Penawaran &amp; SLA Resmi</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

