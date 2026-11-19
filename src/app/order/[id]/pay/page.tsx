"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { siteConfig } from "@/config/site";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  QrCode,
  Copy,
  Check,
  Send,
  HelpCircle,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

interface OrderDetail {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  service_type: string;
  unit_count: number;
  project_address: string;
  total_amount: number;
  payment_status: "menunggu_konfirmasi" | "dikonfirmasi" | "dibatalkan";
  notes?: string;
  created_at: string;
}

export default function OrderPayPage() {
  const params = useParams();
  const orderId = params?.id as string;

  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!orderId) return;

    fetch(`/api/orders/${orderId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setOrder(data.data);
        } else {
          setError(data.error || "Gagal memuat rincian pesanan");
        }
      })
      .catch(() => {
        setError("Tidak dapat terhubung ke server");
      })
      .finally(() => setLoading(false));
  }, [orderId]);

  const handleCopyAmount = () => {
    if (!order) return;
    navigator.clipboard.writeText(order.total_amount.toString());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getWhatsAppMessageUrl = () => {
    if (!order) return "#";
    const text = `Halo Admin ${siteConfig.name}, saya telah melakukan pembayaran tanda jadi via QRIS untuk tiket pesanan:
- No. Tiket: #${order.id}
- Nama Pemesan: ${order.customer_name}
- Layanan: ${order.service_type} (${order.unit_count} unit)
- Nominal: Rp ${order.total_amount.toLocaleString("id-ID")}

Mohon dibantu konfirmasi dan penjadwalan proses selanjutnya. Terima kasih.`;
    return `https://wa.me/${siteConfig.contact.whatsappNumberOnly}?text=${encodeURIComponent(text)}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl border border-secondary/10 shadow-sm text-center max-w-sm w-full">
          <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs font-semibold text-secondary-muted">Memuat kode QRIS &amp; tiket pesanan...</p>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl border border-secondary/10 shadow-sm text-center max-w-md w-full">
          <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
          <h2 className="text-lg font-bold text-secondary">Tiket Pesanan Tidak Ditemukan</h2>
          <p className="text-xs text-secondary-muted mt-2">{error || "Pesanan tidak dapat ditampilkan."}</p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/order"
              className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-dark transition-all"
            >
              Buat Pesanan Baru
            </Link>
            <Link
              href="/"
              className="px-4 py-2 rounded-xl bg-surface-subdued text-secondary text-xs font-semibold hover:bg-secondary-container/50 transition-all"
            >
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isConfirmed = order.payment_status === "dikonfirmasi";

  return (
    <div className="min-h-screen bg-surface py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Navigasi Bar Atas */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/my-orders"
            className="inline-flex items-center gap-2 text-xs font-semibold text-secondary-muted hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Pesanan Saya</span>
          </Link>

          <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-secondary-container text-primary">
            #{order.id}
          </span>
        </div>

        {/* Banner Konfirmasi jika sudah diverifikasi admin */}
        {isConfirmed ? (
          <div className="mb-8 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 flex items-start gap-4">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-emerald-900">Pembayaran Telah Dikonfirmasi!</h3>
              <p className="text-xs text-emerald-800 mt-1">
                Selamat, pembayaran Anda telah dikonfirmasi! Silakan tunggu informasi selanjutnya dari admin melalui email/WhatsApp. Tim teknis {siteConfig.name} sedang menyiapkan koordinasi jadwal untuk lokasi Anda.
              </p>
            </div>
          </div>
        ) : (
          <div className="mb-8 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-3.5">
            <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs">
              <span className="font-bold block">Status: Menunggu Konfirmasi Pembayaran</span>
              <span>
                Silakan lakukan scan QRIS di bawah ini dan kirimkan bukti transaksi melalui tombol WhatsApp agar verifikasi tiket pesanan Anda langsung diproses.
              </span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Kolom Kiri: Tampilan QRIS Standar Nasional */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-secondary/10 p-6 shadow-sm flex flex-col items-center">
            <div className="w-full flex items-center justify-between pb-4 border-b border-secondary/10 mb-5">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-primary" />
                <span className="text-xs font-bold text-secondary uppercase tracking-wider">
                  QRIS Pembayaran Resmi
                </span>
              </div>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                Real-Time QR
              </span>
            </div>

            {/* Container Gambar QRIS */}
            <div className="relative w-full max-w-[320px] aspect-[480/680] rounded-xl overflow-hidden shadow-md border border-secondary/15 bg-white p-1">
              <Image
                src={siteConfig.qrisImage}
                alt="QRIS Pembayaran PT. Rahmat"
                fill
                priority
                className="object-contain"
              />
            </div>

            {/* Nominal yang Harus Dibayar */}
            <div className="w-full mt-6 p-4 rounded-xl bg-surface-subdued border border-secondary/10 text-center">
              <span className="text-xs text-secondary-muted block">Total Nominal yang Harus Dibayar:</span>
              <div className="flex items-center justify-center gap-2 mt-1">
                <span className="text-2xl font-extrabold text-primary">
                  Rp {order.total_amount.toLocaleString("id-ID")}
                </span>
                <button
                  type="button"
                  onClick={handleCopyAmount}
                  className="p-1.5 rounded-lg text-secondary-muted hover:text-primary hover:bg-secondary-container/50 transition-colors"
                  title="Salin Nominal"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              {copied && <span className="text-[10px] text-emerald-600 font-semibold block mt-1">Nominal berhasil disalin!</span>}
            </div>

            {/* Tombol Forward WA */}
            <div className="w-full mt-4 space-y-2">
              <a
                href={getWhatsAppMessageUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-all shadow-sm hover:shadow flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Kirim Bukti Pembayaran via WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>

              <Link
                href="/my-orders"
                className="w-full py-2.5 px-4 rounded-xl bg-surface-subdued hover:bg-secondary-container/40 text-secondary font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <span>Lihat Status di Menu Pesanan Saya</span>
              </Link>
            </div>
          </div>

          {/* Kolom Kanan: Rincian Tiket & Panduan Pembayaran */}
          <div className="lg:col-span-6 space-y-6">
            {/* Rincian Tiket */}
            <div className="bg-white rounded-2xl border border-secondary/10 p-6 shadow-sm">
              <h3 className="text-sm font-bold text-secondary pb-3 border-b border-secondary/10 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>Rincian Tiket Pesanan</span>
              </h3>

              <div className="mt-4 space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-secondary-muted">Nomor Tiket:</span>
                  <span className="font-mono font-bold text-secondary">#{order.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-muted">Nama Pemesan:</span>
                  <span className="font-semibold text-secondary">{order.customer_name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-muted">WhatsApp Klien:</span>
                  <span className="font-semibold text-secondary">{order.customer_phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-muted">Paket Layanan:</span>
                  <span className="font-semibold text-secondary text-right max-w-[200px]">{order.service_type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-muted">Jumlah Unit:</span>
                  <span className="font-semibold text-secondary">{order.unit_count} Unit</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-muted">Alamat Proyek:</span>
                  <span className="font-semibold text-secondary text-right max-w-[220px]">{order.project_address}</span>
                </div>
                {order.notes && (
                  <div className="pt-2 border-t border-secondary/10">
                    <span className="text-secondary-muted block mb-1">Catatan Khusus:</span>
                    <p className="text-secondary italic bg-surface-subdued p-2 rounded-lg text-[11px]">
                      &ldquo;{order.notes}&rdquo;
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Panduan 4 Langkah Pembayaran QRIS */}
            <div className="bg-white rounded-2xl border border-secondary/10 p-6 shadow-sm">
              <h3 className="text-sm font-bold text-secondary pb-3 border-b border-secondary/10 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-primary" />
                <span>Panduan Pembayaran QRIS</span>
              </h3>

              <ol className="mt-4 space-y-3.5 text-xs text-secondary list-decimal list-inside">
                <li className="leading-relaxed">
                  <span className="font-bold">Buka Aplikasi Perbankan / E-Wallet:</span> Buka BCA Mobile, Livin Mandiri, BRImo, BNI, GoPay, OVO, Dana, atau ShopeePay.
                </li>
                <li className="leading-relaxed">
                  <span className="font-bold">Pilih Fitur Scan QR / QRIS:</span> Arahkan kamera smartphone Anda tepat ke gambar QRIS di samping.
                </li>
                <li className="leading-relaxed">
                  <span className="font-bold">Periksa Nama Merchant &amp; Nominal:</span> Pastikan nama penerima tertera <strong>PT. RAHMAT ELECTRONICS INDONESIA</strong> dan masukkan nominal sebesar <strong>Rp {order.total_amount.toLocaleString("id-ID")}</strong>.
                </li>
                <li className="leading-relaxed">
                  <span className="font-bold">Konfirmasi Pembayaran:</span> Simpan bukti transfer dan klik tombol hijau WhatsApp untuk verifikasi cepat oleh admin.
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

