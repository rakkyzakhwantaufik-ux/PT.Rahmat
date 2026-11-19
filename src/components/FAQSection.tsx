"use client";

import { useState } from "react";
import { siteConfig, FAQItem } from "@/config/site";
import { HelpCircle, ChevronDown, MessageSquareText } from "lucide-react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First FAQ open by default

  const toggleFAQ = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-white border-t border-b border-secondary/10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-secondary-container/60 text-secondary text-xs font-bold uppercase tracking-wider font-data mb-2">
            <HelpCircle className="w-4 h-4 text-primary" />
            <span>Pusat Informasi &amp; Jawaban</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-secondary tracking-tight">
            Pertanyaan yang Sering Diajukan (FAQ)
          </h2>
          <p className="text-sm sm:text-base text-secondary-muted mt-2 leading-relaxed">
            Temukan jawaban cepat seputar keaslian produk, perjanjian kontrak SLA, alur tender pengadaan, serta jangkauan logistik PT. Rahmat.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3.5">
          {siteConfig.faqs.map((faq: FAQItem, idx: number) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className="bg-surface rounded-2xl border border-secondary/10 shadow-sm overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-inset"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md shrink-0 mt-0.5">
                      {faq.category}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-secondary text-left">
                      {faq.question}
                    </span>
                  </div>

                  <div
                    className={`w-8 h-8 rounded-full bg-white border border-secondary/10 flex items-center justify-center shrink-0 transition-transform duration-300 text-secondary ${
                      isOpen ? "rotate-180 bg-primary text-white" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-secondary-muted leading-relaxed border-t border-secondary/5 animate-fadeIn">
                    <p className="pl-0 sm:pl-2">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* FAQ Bottom Banner */}
        <div className="mt-10 p-6 rounded-2xl bg-secondary-container/40 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shrink-0 shadow-sm">
              <MessageSquareText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-sm font-bold text-secondary block">
                Punya pertanyaan teknis lain yang belum terjawab?
              </span>
              <span className="text-xs text-secondary-muted">
                Tim spesialis kami siap menjawab pertanyaan Anda secara langsung.
              </span>
            </div>
          </div>

          <a
            href={`https://wa.me/${siteConfig.contact.whatsappNumberOnly}?text=${encodeURIComponent(
              "Halo PT. Rahmat, saya ingin bertanya lebih lanjut mengenai produk dan layanan korporat..."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold text-xs transition-all shadow-sm shrink-0"
          >
            Tanya via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

