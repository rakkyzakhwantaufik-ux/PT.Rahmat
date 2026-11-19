"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Sparkles,
  CheckCircle,
  ExternalLink,
  MessageCircle,
} from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    category: "Pengadaan Korporat & B2B",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const getWaFormattedUrl = () => {
    const text = encodeURIComponent(
      `*FORMULIR PENAWARAN & KONSULTASI B2B*\n\n` +
      `*Nama Lengkap:* ${formData.name}\n` +
      `*Email:* ${formData.email}\n` +
      `*WhatsApp:* ${formData.phone}\n` +
      `*Kategori:* ${formData.category}\n` +
      `*Kebutuhan:* ${formData.message}\n\n` +
      `_Dikirim melalui formulir website resmi ${siteConfig.name}_`
    );
    return `https://wa.me/${siteConfig.contact.whatsappNumberOnly}?text=${text}`;
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-primary font-bold">
            Layanan Pelanggan &amp; Konsultasi
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-secondary tracking-tight mt-1">
            Hubungi Tim Ahli Kami &amp; Kunjungi Showroom
          </h2>
          <p className="text-sm sm:text-base text-secondary-muted mt-2 leading-relaxed">
            Spesialis teknis dan konsultan pengadaan {siteConfig.name} siap memberikan rekomendasi spesifikasi perangkat, simulasi biaya efisiensi, dan dukungan purna jual.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Contact Cards & Inquiry Form */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Quick Contact Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-4 sm:p-5 rounded-2xl border border-secondary/10 shadow-sm flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-secondary-container/60 text-primary flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase font-bold text-secondary-muted tracking-wider">
                    Kantor Pusat &amp; Fasilitas
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-secondary mt-1">
                    {siteConfig.contact.address}
                  </span>
                  <span className="text-xs text-secondary-muted mt-0.5">
                    Kawasan Industri Delta Silicon 2, Cikarang Pusat
                  </span>
                </div>
              </div>

              <div className="bg-white p-4 sm:p-5 rounded-2xl border border-secondary/10 shadow-sm flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-secondary-container/60 text-primary flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase font-bold text-secondary-muted tracking-wider">
                    Telepon &amp; WhatsApp
                  </span>
                  <a
                    href={`https://wa.me/${siteConfig.contact.whatsappNumberOnly}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs sm:text-sm font-semibold text-primary hover:underline mt-1"
                  >
                    WA: {siteConfig.contact.whatsapp}
                  </a>
                  <span className="text-xs text-secondary-muted">
                    Telp: {siteConfig.contact.phone}
                  </span>
                </div>
              </div>

              <div className="bg-white p-4 sm:p-5 rounded-2xl border border-secondary/10 shadow-sm flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-secondary-container/60 text-primary flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase font-bold text-secondary-muted tracking-wider">
                    Surel Korporat
                  </span>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-xs sm:text-sm font-semibold text-secondary hover:text-primary mt-1"
                  >
                    {siteConfig.contact.email}
                  </a>
                  <span className="text-xs text-secondary-muted">
                    {siteConfig.contact.b2bEmail}
                  </span>
                </div>
              </div>

              <div className="bg-white p-4 sm:p-5 rounded-2xl border border-secondary/10 shadow-sm flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-secondary-container/60 text-primary flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs uppercase font-bold text-secondary-muted tracking-wider">
                    Jam Layanan Operasional
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-secondary mt-1">
                    {siteConfig.contact.operationalHours}
                  </span>
                  <span className="text-xs text-secondary-muted">
                    Service Center Walk-in Ready
                  </span>
                </div>
              </div>
            </div>

            {/* Interactive Form */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-secondary/10 shadow-sm">
              <div className="mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-secondary">
                  Kirimkan Kebutuhan atau Permintaan Penawaran
                </h3>
                <p className="text-xs sm:text-sm text-secondary-muted mt-1">
                  Isi data Anda, tim perwakilan kami akan merespon dalam waktu maksimal 1x24 jam kerja.
                </p>
              </div>

              {submitted ? (
                <div className="p-6 sm:p-8 rounded-2xl bg-secondary-container/30 border border-primary/20 flex flex-col items-center text-center gap-4 animate-fadeIn">
                  <CheckCircle className="w-14 h-14 text-emerald-600" />
                  <div>
                    <h4 className="text-lg font-bold text-secondary">
                      Permintaan Anda Berhasil Diterima!
                    </h4>
                    <p className="text-xs sm:text-sm text-secondary-muted max-w-md mt-1">
                      Terima kasih telah mempercayakan kebutuhan teknologi kepada {siteConfig.name}. Tim Account Executive kami akan menghubungi Anda segera.
                    </p>
                  </div>

                  {/* Direct WhatsApp Forward Button */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
                    <a
                      href={getWaFormattedUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-xs shadow-md transition-all w-full sm:w-auto"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Lanjutkan Chat via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-2.5 rounded-xl text-xs font-semibold text-secondary bg-surface-subdued hover:bg-secondary-container/50 transition-colors w-full sm:w-auto"
                    >
                      Kirim Formulir Lain
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-secondary mb-1">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Contoh: Hendra Wijaya"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/15 text-sm bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-secondary mb-1">
                        Alamat Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="nama@instansi.co.id"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/15 text-sm bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-secondary mb-1">
                        Nomor WhatsApp *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+62 812-xxxx-xxxx"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/15 text-sm bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="category" className="block text-xs font-semibold text-secondary mb-1">
                        Kategori Keperluan
                      </label>
                      <select
                        id="category"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/15 text-sm bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      >
                        <option value="Pengadaan Korporat & B2B">Pengadaan Korporat &amp; B2B</option>
                        <option value="Instalasi Audio-Visual & Videowall">Instalasi Audio-Visual &amp; Videowall</option>
                        <option value="Smart Office & Otomasi Gedung">Smart Office &amp; Otomasi Gedung</option>
                        <option value="Servis & Kontrak Pemeliharaan SLA">Servis &amp; Kontrak SLA</option>
                        <option value="Kemitraan Distribusi / Retail">Kemitraan Distribusi / Retail</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-secondary mb-1">
                      Deskripsi Kebutuhan / Tipe Perangkat
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tuliskan estimasi jumlah unit, spesifikasi ruangan, atau kendala teknis yang ingin dikonsultasikan..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/15 text-sm bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-6 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  >
                    <span>Kirim Pesan Permintaan</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Google Maps Embed & Showroom Highlights */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white p-6 rounded-2xl border border-secondary/10 shadow-sm flex flex-col">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-secondary/10">
                <div>
                  <h3 className="text-base font-bold text-secondary">
                    Pusat Fasilitas &amp; Kantor
                  </h3>
                  <p className="text-xs text-secondary-muted">
                    Kawasan Industri Delta Silicon 2, Cikarang Pusat
                  </p>
                </div>
                <a
                  href={siteConfig.contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-secondary-container text-secondary hover:bg-primary hover:text-white transition-colors"
                >
                  <span>Buka Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Map Embed Frame */}
              <div className="w-full h-80 rounded-xl overflow-hidden relative border border-secondary/10 bg-surface-subdued shadow-inner">
                <iframe
                  title={`Lokasi Google Maps ${siteConfig.name}`}
                  src={siteConfig.contact.mapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>

              {/* Showroom facilities badges */}
              <div className="grid grid-cols-2 gap-3 mt-4 pt-2">
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-subdued text-secondary">
                  <Sparkles className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-xs font-medium">Parkir VIP Gratis</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-subdued text-secondary">
                  <Sparkles className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-xs font-medium">Express Repair Walk-in</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-subdued text-secondary">
                  <Sparkles className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-xs font-medium">Interactive Demo Area</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-subdued text-secondary">
                  <Sparkles className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-xs font-medium">B2B Executive Lounge</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
