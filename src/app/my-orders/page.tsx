"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { siteConfig } from "@/config/site";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  XCircle,
  QrCode,
  Plus,
  Building2,
  ExternalLink,
  MessageSquare,
  AlertCircle,
  Layers,
} from "lucide-react";

interface UserOrder {
  id: string;
  customer_name: string;
  service_type: string;
  unit_count: number;
  project_address: string;
  total_amount: number;
  payment_status: "menunggu_konfirmasi" | "dikonfirmasi" | "dibatalkan";
  notes?: string;
  created_at: string;
}

export default function MyOrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<UserOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/orders")
      .then(async (res) => {
        if (res.status === 401) {
          router.push("/login?callbackUrl=/my-orders");
          return null;
        }
        return res.json();
      })
      .then((data) => {
        if (!data) return;
        if (data.success) {
          setOrders(data.data || []);
        } else {
          setError(data.error || "Gagal memuat daftar pesanan");
        }
      })
      .catch(() => {
        setError("Tidak dapat terhubung ke server");
      })
      .finally(() => setLoading(false));
  }, [router]);

  return (
    <div className="min-h-screen bg-surface py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Navigasi Atas */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-secondary-muted hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>

          <Link
            href="/order"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-dark transition-all shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Pesan Layanan Baru</span>
          </Link>
        </div>

        {/* Header Halaman */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-secondary tracking-tight">
            Pesanan &amp; Tiket Layanan Anda
          </h1>
          <p className="text-xs sm:text-sm text-secondary-muted mt-1">
            Pantau status verifikasi pembayaran QRIS, progres survei, dan kontrak pengadaan perangkat {siteConfig.name} Anda.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="bg-white rounded-2xl border border-secondary/10 p-12 text-center shadow-sm">
            <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-xs font-semibold text-secondary-muted">Memuat daftar pesanan Anda...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-2xl border border-secondary/10 p-12 text-center shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-secondary-container/60 text-primary flex items-center justify-center mx-auto mb-4">
              <Layers className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-secondary">Belum Ada Tiket Pesanan</h3>
            <p className="text-xs text-secondary-muted mt-1.5 max-w-sm mx-auto">
              Anda belum memiliki pesanan layanan aktif. Buat reservasi pengadaan atau survei teknis dengan mudah menggunakan form pemesanan kami.
            </p>
            <Link
              href="/order"
              className="inline-flex items-center gap-2 mt-5 px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-dark transition-all shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Buat Pesanan Pertama</span>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((item) => {
              const isConfirmed = item.payment_status === "dikonfirmasi";
              const isPending = item.payment_status === "menunggu_konfirmasi";
              const isCancelled = item.payment_status === "dibatalkan";

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-secondary/10 p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-secondary/10 gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-extrabold text-secondary bg-surface-subdued px-3 py-1 rounded-lg border border-secondary/10">
                        #{item.id}
                      </span>
                      <span className="text-xs text-secondary-muted">
                        {new Date(item.created_at).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    {/* Status Badge */}
                    <div>
                      {isConfirmed && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Dikonfirmasi</span>
                        </span>
                      )}
                      {isPending && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                          <Clock className="w-3.5 h-3.5 text-amber-600" />
                          <span>Menunggu Konfirmasi</span>
                        </span>
                      )}
                      {isCancelled && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800">
                          <XCircle className="w-3.5 h-3.5 text-red-600" />
                          <span>Dibatalkan</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Konten Rincian */}
                  <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-secondary-muted block">Paket Layanan:</span>
                      <span className="font-bold text-secondary text-sm block mt-0.5">{item.service_type}</span>
                      <span className="text-secondary-muted text-[11px] mt-0.5 block">{item.unit_count} unit</span>
                    </div>

                    <div>
                      <span className="text-secondary-muted block">Lokasi Instalasi:</span>
                      <span className="font-semibold text-secondary block mt-0.5 line-clamp-2">
                        {item.project_address}
                      </span>
                    </div>

                    <div>
                      <span className="text-secondary-muted block">Total Biaya Tanda Jadi:</span>
                      <span className="font-extrabold text-primary text-base block mt-0.5">
                        Rp {item.total_amount.toLocaleString("id-ID")}
                      </span>
                    </div>
                  </div>

                  {/* Pesan Sesuai Spesifikasi SKILL.md */}
                  {isConfirmed && (
                    <div className="mb-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>
                        <strong>Selamat, pembayaran Anda telah dikonfirmasi!</strong> Silakan tunggu informasi selanjutnya dari admin melalui email/WhatsApp. Tim teknisi PT. Rahmat akan segera menghubungi Anda untuk koordinasi teknis.
                      </span>
                    </div>
                  )}

                  {isPending && (
                    <div className="mb-4 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                      <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>
                        Pembayaran tiket Anda sedang dalam proses verifikasi tim admin. Jika belum menyelesaikan scan QRIS atau belum mengirimkan bukti pembayaran, silakan klik tombol di bawah ini.
                      </span>
                    </div>
                  )}

                  {/* Aksi */}
                  <div className="pt-3 border-t border-secondary/10 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={`/order/${item.id}/pay`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-secondary-container text-primary font-bold text-xs hover:bg-secondary-container/70 transition-colors"
                    >
                      <QrCode className="w-4 h-4" />
                      <span>Buka Halaman QRIS &amp; Detail</span>
                    </Link>

                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsappNumberOnly}?text=${encodeURIComponent(
                        `Halo Admin PT. Rahmat, saya ingin menanyakan progres tiket pesanan #${item.id} atas nama ${item.customer_name}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary-muted hover:text-emerald-700 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-emerald-600" />
                      <span>Bantuan WhatsApp</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

