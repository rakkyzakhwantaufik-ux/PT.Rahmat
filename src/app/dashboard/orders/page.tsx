"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import {
  ShoppingCart,
  CheckCircle2,
  XCircle,
  Clock,
  Search,
  Filter,
  ExternalLink,
  MessageCircle,
  Phone,
  Building2,
  Calendar,
  AlertCircle,
  Eye,
  X,
} from "lucide-react";

interface AdminOrder {
  id: string;
  user_id: string;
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
  updated_at: string;
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [notification, setNotification] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/orders");
      const data = await res.json();
      if (data.success) {
        setOrders(data.data || []);
      }
    } catch {
      setNotification({ type: "error", text: "Gagal memuat data pesanan." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleUpdateStatus = async (orderId: string, newStatus: "dikonfirmasi" | "dibatalkan") => {
    if (!confirm(`Apakah Anda yakin ingin mengubah status tiket #${orderId} menjadi '${newStatus}'?`)) {
      return;
    }

    setActionLoading(true);
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ payment_status: newStatus }),
      });

      const data = await res.json();
      if (data.success) {
        setNotification({
          type: "success",
          text: `Status pesanan #${orderId} berhasil diubah menjadi '${newStatus}'.`,
        });
        // Update state lokal
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? { ...o, payment_status: newStatus } : o))
        );
        if (selectedOrder && selectedOrder.id === orderId) {
          setSelectedOrder({ ...selectedOrder, payment_status: newStatus });
        }
      } else {
        setNotification({ type: "error", text: data.error || "Gagal memperbarui status." });
      }
    } catch {
      setNotification({ type: "error", text: "Terjadi kesalahan server saat memperbarui status." });
    } finally {
      setActionLoading(false);
    }
  };

  const filteredOrders = orders.filter((o) => {
    const matchesSearch =
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.customer_phone.includes(searchQuery) ||
      o.service_type.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === "all" || o.payment_status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const countPending = orders.filter((o) => o.payment_status === "menunggu_konfirmasi").length;
  const countConfirmed = orders.filter((o) => o.payment_status === "dikonfirmasi").length;

  return (
    <div className="space-y-6">
      {/* Header Halaman */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-secondary">
            Manajemen Pesanan &amp; Verifikasi QRIS
          </h1>
          <p className="text-xs text-secondary-muted mt-1">
            Kelola tiket pesanan pengadaan, booking survei teknis, dan verifikasi konfirmasi pembayaran tanda jadi klien.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-amber-100 text-amber-900 border border-amber-200">
            {countPending} Menunggu Konfirmasi
          </span>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-900 border border-emerald-200">
            {countConfirmed} Dikonfirmasi
          </span>
        </div>
      </div>

      {notification && (
        <div
          className={`p-3.5 rounded-xl text-xs flex items-center justify-between gap-2 ${
            notification.type === "success"
              ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
              : "bg-red-50 border border-red-200 text-red-800"
          }`}
        >
          <span>{notification.text}</span>
          <button onClick={() => setNotification(null)} className="font-bold hover:underline">
            ✕
          </button>
        </div>
      )}

      {/* Filter & Pencarian */}
      <div className="bg-white p-4 rounded-2xl border border-secondary/10 shadow-sm flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-secondary-muted absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari ID tiket, nama perusahaan, atau nomor WA..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-secondary/15 text-xs bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-secondary-muted" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-secondary/15 text-xs bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary font-medium"
          >
            <option value="all">Semua Status</option>
            <option value="menunggu_konfirmasi">Menunggu Konfirmasi</option>
            <option value="dikonfirmasi">Dikonfirmasi</option>
            <option value="dibatalkan">Dibatalkan</option>
          </select>
        </div>
      </div>

      {/* Tabel Pesanan */}
      <div className="bg-white rounded-2xl border border-secondary/10 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-xs text-secondary-muted">
            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            <span>Memuat daftar pesanan masuk...</span>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="p-12 text-center text-xs text-secondary-muted">
            <ShoppingCart className="w-8 h-8 text-secondary-muted mx-auto mb-2 opacity-50" />
            <span>Tidak ada tiket pesanan yang sesuai dengan filter pencarian.</span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-surface-subdued border-b border-secondary/10 text-secondary font-bold">
                <tr>
                  <th className="py-3.5 px-4">No. Tiket</th>
                  <th className="py-3.5 px-4">Nama Pemesan / PT</th>
                  <th className="py-3.5 px-4">Paket Layanan</th>
                  <th className="py-3.5 px-4">Qty</th>
                  <th className="py-3.5 px-4">Total Biaya</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-center">Aksi Cepat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-secondary/10 text-secondary">
                {filteredOrders.map((o) => {
                  const isConfirmed = o.payment_status === "dikonfirmasi";
                  const isPending = o.payment_status === "menunggu_konfirmasi";
                  const isCancelled = o.payment_status === "dibatalkan";

                  return (
                    <tr key={o.id} className="hover:bg-surface-subdued/50 transition-colors">
                      <td className="py-3.5 px-4 font-mono font-bold text-primary">#{o.id}</td>
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-secondary">{o.customer_name}</div>
                        <div className="text-[11px] text-secondary-muted">{o.customer_phone}</div>
                      </td>
                      <td className="py-3.5 px-4 font-medium text-secondary">{o.service_type}</td>
                      <td className="py-3.5 px-4 font-bold">{o.unit_count} unit</td>
                      <td className="py-3.5 px-4 font-extrabold text-secondary">
                        Rp {o.total_amount.toLocaleString("id-ID")}
                      </td>
                      <td className="py-3.5 px-4">
                        {isConfirmed && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            <span>Dikonfirmasi</span>
                          </span>
                        )}
                        {isPending && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800">
                            <Clock className="w-3 h-3 text-amber-600" />
                            <span>Menunggu</span>
                          </span>
                        )}
                        {isCancelled && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-red-100 text-red-800">
                            <XCircle className="w-3 h-3 text-red-600" />
                            <span>Batal</span>
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedOrder(o)}
                            className="p-1.5 rounded-lg bg-secondary-container/50 text-secondary hover:text-primary hover:bg-secondary-container transition-colors"
                            title="Lihat Detail Pesanan"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {/* Tombol Konfirmasi Cepat */}
                          {isPending && (
                            <button
                              type="button"
                              disabled={actionLoading}
                              onClick={() => handleUpdateStatus(o.id, "dikonfirmasi")}
                              className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-bold text-[11px] hover:bg-emerald-700 transition-colors shadow-sm disabled:opacity-50"
                              title="Konfirmasi Pembayaran"
                            >
                              Konfirmasi
                            </button>
                          )}

                          {/* Pintasan WhatsApp Admin */}
                          <a
                            href={`https://wa.me/${o.customer_phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                              `Halo ${o.customer_name}, kami dari tim administrasi ${siteConfig.name} terkait tiket pesanan #${o.id} (${o.service_type}).`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
                            title="Hubungi Klien via WhatsApp"
                          >
                            <MessageCircle className="w-4 h-4" />
                          </a>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal Detail Pesanan */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-secondary/15 animate-fadeIn">
            <div className="flex items-center justify-between pb-4 border-b border-secondary/10">
              <div>
                <h3 className="text-base font-bold text-secondary">
                  Detail Tiket #{selectedOrder.id}
                </h3>
                <span className="text-[11px] text-secondary-muted">
                  Dibuat pada {new Date(selectedOrder.created_at).toLocaleString("id-ID")}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 rounded-lg text-secondary-muted hover:text-secondary hover:bg-surface-subdued"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-4 space-y-3 text-xs text-secondary">
              <div className="flex justify-between">
                <span className="text-secondary-muted">Pemesan:</span>
                <span className="font-bold">{selectedOrder.customer_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-muted">WhatsApp Klien:</span>
                <span className="font-mono font-bold text-emerald-700">{selectedOrder.customer_phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-muted">Email Akun:</span>
                <span className="font-medium">{selectedOrder.customer_email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-muted">Layanan / Paket:</span>
                <span className="font-bold text-primary">{selectedOrder.service_type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-muted">Jumlah Unit:</span>
                <span className="font-bold">{selectedOrder.unit_count} unit</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary-muted">Total Pembayaran QRIS:</span>
                <span className="font-extrabold text-base text-primary">
                  Rp {selectedOrder.total_amount.toLocaleString("id-ID")}
                </span>
              </div>
              <div className="pt-2 border-t border-secondary/10">
                <span className="text-secondary-muted block mb-1">Alamat Pemasangan / Proyek:</span>
                <p className="bg-surface-subdued p-2.5 rounded-lg text-secondary">
                  {selectedOrder.project_address}
                </p>
              </div>
              {selectedOrder.notes && (
                <div>
                  <span className="text-secondary-muted block mb-1">Catatan Klien:</span>
                  <p className="bg-surface-subdued p-2.5 rounded-lg italic text-secondary text-[11px]">
                    &ldquo;{selectedOrder.notes}&rdquo;
                  </p>
                </div>
              )}
            </div>

            {/* Aksi Modal */}
            <div className="pt-4 border-t border-secondary/10 flex flex-wrap gap-2 justify-end">
              <a
                href={`https://wa.me/${selectedOrder.customer_phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                  `Halo ${selectedOrder.customer_name}, kami dari tim administrasi PT. Rahmat mengenai tiket pesanan #${selectedOrder.id}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat WhatsApp Klien</span>
              </a>

              {selectedOrder.payment_status === "menunggu_konfirmasi" && (
                <>
                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() => handleUpdateStatus(selectedOrder.id, "dikonfirmasi")}
                    className="px-3.5 py-2 rounded-xl bg-primary hover:bg-primary-dark text-white text-xs font-bold transition-all shadow-sm disabled:opacity-50"
                  >
                    Konfirmasi Pembayaran
                  </button>
                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={() => handleUpdateStatus(selectedOrder.id, "dibatalkan")}
                    className="px-3.5 py-2 rounded-xl bg-red-100 hover:bg-red-200 text-red-700 text-xs font-bold transition-all disabled:opacity-50"
                  >
                    Tolak / Batalkan
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="px-3 py-2 rounded-xl bg-surface-subdued hover:bg-secondary-container/40 text-secondary text-xs font-semibold"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

