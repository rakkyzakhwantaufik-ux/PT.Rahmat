"use client";

import { Suspense, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { siteConfig, ProductItem } from "@/config/site";
import {
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  QrCode,
  ShieldCheck,
  Building2,
  Phone,
  Layers,
  MapPin,
  FileText,
  LogIn,
  ShoppingBag,
  Tag,
  Check,
} from "lucide-react";

function OrderFormComponent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryItemId = searchParams.get("item");

  // Auth State
  const [user, setUser] = useState<{ id: string; name: string; email: string; role: string } | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  // Form Mode: "product" (Pilih Perangkat Spesifik) atau "package" (Paket Layanan Umum)
  const [orderMode, setOrderMode] = useState<"product" | "package">("product");

  // Selected Product State
  const initialProduct =
    siteConfig.products.find((p) => p.id === queryItemId) || siteConfig.products[0];
  const [selectedProductId, setSelectedProductId] = useState<string>(initialProduct.id);

  // Selected Service Package State
  const [selectedPackageName, setSelectedPackageName] = useState<string>(siteConfig.orderPackages[0].name);

  // Form Fields
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [unitCount, setUnitCount] = useState<number>(1);
  const [projectAddress, setProjectAddress] = useState("");
  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Cek sesi user saat ini
  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.user) {
          setUser(data.user);
          setCustomerName(data.user.name || "");
        }
      })
      .catch(() => {})
      .finally(() => setAuthChecked(true));
  }, []);

  // Update selection if query param changes
  useEffect(() => {
    if (queryItemId) {
      const match = siteConfig.products.find((p) => p.id === queryItemId);
      if (match) {
        setSelectedProductId(match.id);
        setOrderMode("product");
      }
    }
  }, [queryItemId]);

  const activeProduct =
    siteConfig.products.find((p) => p.id === selectedProductId) || siteConfig.products[0];
  const activePackage =
    siteConfig.orderPackages.find((pkg) => pkg.name === selectedPackageName) ||
    siteConfig.orderPackages[0];

  // Perhitungan Biaya
  const isProductMode = orderMode === "product";
  const itemFullPrice = isProductMode ? activeProduct.unitPrice * unitCount : 0;
  const depositRate = isProductMode ? activeProduct.depositAmount : activePackage.depositAmount;
  const totalDepositQRIS = depositRate * unitCount;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!user) {
      router.push(`/login?callbackUrl=/order${queryItemId ? `?item=${queryItemId}` : ""}`);
      return;
    }

    setLoading(true);

    const serviceTitle = isProductMode
      ? `[${activeProduct.brand}] ${activeProduct.name}`
      : activePackage.name;

    const fullNotes = isProductMode
      ? `Item: ${activeProduct.name} | Harga Satuan: Rp ${activeProduct.unitPrice.toLocaleString(
          "id-ID"
        )} | Total Nilai Barang: Rp ${itemFullPrice.toLocaleString("id-ID")}${
          notes ? ` | Catatan: ${notes}` : ""
        }`
      : notes;

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: customerPhone,
          service_type: serviceTitle,
          unit_count: unitCount,
          project_address: projectAddress,
          total_amount: totalDepositQRIS,
          notes: fullNotes,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Gagal membuat pesanan. Silakan periksa kembali form Anda.");
        setLoading(false);
        return;
      }

      // Berhasil dibuat -> redirect ke halaman pembayaran QRIS
      router.push(`/order/${data.data.id}/pay`);
    } catch {
      setError("Tidak dapat terhubung ke server. Silakan coba lagi.");
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Navigasi Kembali */}
      <div className="mb-6 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-secondary-muted hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </Link>

        <div className="flex items-center gap-3">
          <a
            href="/#catalog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary-muted hover:text-primary transition-colors"
          >
            <Tag className="w-4 h-4" />
            <span>Lihat Semua Katalog &amp; Harga</span>
          </a>

          {user ? (
            <Link
              href="/my-orders"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline bg-secondary-container/50 px-3 py-1.5 rounded-lg"
            >
              <QrCode className="w-4 h-4" />
              <span>Pesanan Saya</span>
            </Link>
          ) : (
            <Link
              href="/login?callbackUrl=/order"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
            >
              <LogIn className="w-4 h-4" />
              <span>Masuk Akun</span>
            </Link>
          )}
        </div>
      </div>

      {/* Header Form Pemesanan */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-container text-primary font-bold text-xs mb-3">
          <ShoppingBag className="w-4 h-4" />
          <span>Form Pemesanan Perangkat &amp; Transparansi Harga</span>
        </div>
        <h1 className="text-3xl font-extrabold text-secondary tracking-tight">
          Buat Pesanan Perangkat &amp; Layanan
        </h1>
        <p className="text-sm text-secondary-muted mt-2 max-w-2xl mx-auto">
          Pilih item elektronik komersial bergaransi ATPM, atur kuantitas unit, lihat rincian harga transparan, dan selesaikan booking tanda jadi melalui QRIS resmi {siteConfig.name}.
        </p>
      </div>

      {/* Banner Login Guard jika belum login */}
      {authChecked && !user && (
        <div className="mb-8 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-amber-900">Perhatian: Anda Belum Masuk ke Akun</p>
              <p className="text-xs text-amber-800 mt-0.5">
                Agar tiket pesanan tercatat di akun Anda dan dapat dipantau statusnya, silakan masuk terlebih dahulu atau buat akun baru.
              </p>
            </div>
          </div>
          <Link
            href="/login?callbackUrl=/order"
            className="shrink-0 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-all shadow-sm"
          >
            Masuk Sekarang
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Kolom Kiri: Form Pemesanan */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-secondary/10 p-6 sm:p-8 shadow-sm">
          {error && (
            <div className="mb-6 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Tab Pilihan Mode: Item Produk vs Paket Layanan */}
            <div>
              <label className="block text-xs font-bold text-secondary mb-2">
                Jenis Pemesanan:
              </label>
              <div className="grid grid-cols-2 gap-2 p-1 bg-surface-subdued rounded-xl border border-secondary/10">
                <button
                  type="button"
                  onClick={() => setOrderMode("product")}
                  className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    isProductMode
                      ? "bg-white text-primary shadow-sm"
                      : "text-secondary-muted hover:text-secondary"
                  }`}
                >
                  <Tag className="w-3.5 h-3.5" />
                  <span>Pilih Item Perangkat ({siteConfig.products.length} Item)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setOrderMode("package")}
                  className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    !isProductMode
                      ? "bg-white text-primary shadow-sm"
                      : "text-secondary-muted hover:text-secondary"
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Paket Layanan &amp; Survei</span>
                </button>
              </div>
            </div>

            {/* Mode A: Daftar Item Produk Lengkap dengan Gambar & Harga */}
            {isProductMode ? (
              <div>
                <label className="block text-xs font-bold text-secondary mb-2 flex items-center justify-between">
                  <span>Pilih Item Elektronik dari Katalog:</span>
                  <span className="text-[11px] text-primary font-semibold">
                    Harga Transparan &amp; Garansi ATPM
                  </span>
                </label>

                <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                  {siteConfig.products.map((item) => {
                    const isSelected = selectedProductId === item.id;
                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedProductId(item.id)}
                        className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                          isSelected
                            ? "border-primary bg-secondary-container/40 ring-1 ring-primary"
                            : "border-secondary/15 hover:border-secondary/30 bg-surface-subdued hover:bg-white"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {/* Mini Thumbnail */}
                          <div className="relative w-14 h-14 rounded-lg bg-white border border-secondary/10 p-1 shrink-0 flex items-center justify-center">
                            <Image
                              src={item.image}
                              alt={item.name}
                              width={48}
                              height={48}
                              className="object-contain"
                            />
                          </div>

                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-secondary/80 text-white">
                                {item.brand}
                              </span>
                              <span className="text-xs font-bold text-secondary truncate">
                                {item.name}
                              </span>
                            </div>
                            <span className="text-[11px] text-secondary-muted block mt-0.5">
                              {item.category} • {item.warranty}
                            </span>
                          </div>
                        </div>

                        {/* Harga Satuan */}
                        <div className="text-right shrink-0">
                          <span className="text-xs font-extrabold text-secondary block">
                            Rp {item.unitPrice.toLocaleString("id-ID")}
                          </span>
                          <span className="text-[10px] text-primary font-bold block">
                            DP Rp {item.depositAmount.toLocaleString("id-ID")}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* Mode B: Paket Layanan / Survei Lapangan */
              <div>
                <label className="block text-xs font-bold text-secondary mb-2">
                  Pilih Paket Layanan:
                </label>
                <div className="space-y-2">
                  {siteConfig.orderPackages.map((pkg) => (
                    <label
                      key={pkg.id}
                      className={`block p-3.5 rounded-xl border cursor-pointer transition-all ${
                        selectedPackageName === pkg.name
                          ? "border-primary bg-secondary-container/40 ring-1 ring-primary"
                          : "border-secondary/15 hover:border-secondary/30 bg-surface-subdued"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-2.5">
                          <input
                            type="radio"
                            name="packageName"
                            checked={selectedPackageName === pkg.name}
                            onChange={() => setSelectedPackageName(pkg.name)}
                            className="mt-1 text-primary focus:ring-primary"
                          />
                          <div>
                            <span className="font-bold text-xs text-secondary block">{pkg.name}</span>
                            <span className="text-[11px] text-secondary-muted block mt-0.5">
                              {pkg.description}
                            </span>
                          </div>
                        </div>
                        <span className="text-xs font-extrabold text-primary shrink-0 pl-2">
                          DP Rp {pkg.depositAmount.toLocaleString("id-ID")}
                        </span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Input Kuantitas / Jumlah Unit */}
            <div className="p-4 rounded-xl bg-surface-subdued border border-secondary/10 flex items-center justify-between">
              <div>
                <label htmlFor="unitCount" className="block text-xs font-bold text-secondary">
                  Jumlah Kuantitas Unit / Titik:
                </label>
                <span className="text-[11px] text-secondary-muted">
                  {isProductMode
                    ? `Perhitungan harga otomatis: Rp ${activeProduct.unitPrice.toLocaleString("id-ID")} x ${unitCount}`
                    : `Biaya tanda jadi disesuaikan dengan jumlah titik`}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setUnitCount((prev) => Math.max(1, prev - 1))}
                  className="w-8 h-8 rounded-lg bg-white border border-secondary/20 text-secondary font-bold text-sm hover:bg-secondary-container/40 transition-colors"
                >
                  -
                </button>
                <input
                  id="unitCount"
                  type="number"
                  min={1}
                  max={100}
                  required
                  value={unitCount}
                  onChange={(e) => setUnitCount(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-14 text-center py-1.5 rounded-lg border border-secondary/20 text-sm bg-white font-extrabold text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button
                  type="button"
                  onClick={() => setUnitCount((prev) => prev + 1)}
                  className="w-8 h-8 rounded-lg bg-white border border-secondary/20 text-secondary font-bold text-sm hover:bg-secondary-container/40 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Data Pemesan */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="customerName" className="block text-xs font-bold text-secondary mb-1 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-primary" />
                  <span>Nama Pemesan / Perusahaan</span>
                </label>
                <input
                  id="customerName"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: PT. Adhi Karya (Bpk. Budi)"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/15 text-sm bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="customerPhone" className="block text-xs font-bold text-secondary mb-1 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-primary" />
                  <span>Nomor WhatsApp Aktif</span>
                </label>
                <input
                  id="customerPhone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Contoh: +62 812-3456-7890"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/15 text-sm bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {/* Lokasi Pemasangan */}
            <div>
              <label htmlFor="projectAddress" className="block text-xs font-bold text-secondary mb-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                <span>Alamat Lokasi Pemasangan / Fasilitas Kantor</span>
              </label>
              <input
                id="projectAddress"
                type="text"
                required
                value={projectAddress}
                onChange={(e) => setProjectAddress(e.target.value)}
                placeholder="Contoh: Menara Mandiri Lt. 15, Jl. Gatot Subroto, Jakarta Selatan"
                className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/15 text-sm bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Catatan Kebutuhan Khusus */}
            <div>
              <label htmlFor="notes" className="block text-xs font-bold text-secondary mb-1 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-primary" />
                <span>Catatan Tambahan / Spesifikasi Khusus (Opsional)</span>
              </label>
              <textarea
                id="notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Permintaan jadwal survei teknisi, kebutuhan braket wall-mount, atau spesifikasi khusus..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/15 text-sm bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Tombol Lanjut ke QRIS */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-4 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold text-sm transition-all shadow-md hover:shadow-lg disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Membuat Tiket Pesanan...</span>
                </>
              ) : (
                <>
                  <QrCode className="w-4 h-4" />
                  <span>Lanjut Bayar Tanda Jadi QRIS (Rp {totalDepositQRIS.toLocaleString("id-ID")})</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Kolom Kanan: Rincian Harga & Item Terpilih */}
        <div className="lg:col-span-5 space-y-6">
          {/* Kartu Ringkasan Harga Transparan */}
          <div className="bg-white rounded-2xl border border-secondary/10 p-6 shadow-sm">
            <h3 className="text-sm font-bold text-secondary pb-3 border-b border-secondary/10 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Ringkasan Item &amp; Biaya Pesanan</span>
            </h3>

            {isProductMode ? (
              <div className="mt-4">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-subdued border border-secondary/10 mb-4">
                  <div className="relative w-12 h-12 bg-white rounded-lg p-1 shrink-0 flex items-center justify-center border border-secondary/10">
                    <Image
                      src={activeProduct.image}
                      alt={activeProduct.name}
                      width={40}
                      height={40}
                      className="object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-extrabold text-primary uppercase block">
                      {activeProduct.brand} • {activeProduct.category}
                    </span>
                    <span className="text-xs font-bold text-secondary truncate block">
                      {activeProduct.name}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between text-secondary-muted">
                    <span>Harga Satuan Item:</span>
                    <span className="font-semibold text-secondary">
                      Rp {activeProduct.unitPrice.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <div className="flex justify-between text-secondary-muted">
                    <span>Jumlah Kuantitas:</span>
                    <span className="font-semibold text-secondary">{unitCount} Unit</span>
                  </div>
                  <div className="flex justify-between text-secondary-muted">
                    <span>Total Estimasi Nilai Barang:</span>
                    <span className="font-bold text-secondary">
                      Rp {itemFullPrice.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-secondary/10 flex justify-between items-baseline">
                    <div>
                      <span className="font-bold text-secondary text-xs block">
                        Tanda Jadi QRIS (Booking Slot):
                      </span>
                      <span className="text-[11px] text-secondary-muted">
                        Dipotong dari total saat pelunasan
                      </span>
                    </div>
                    <span className="font-extrabold text-primary text-xl">
                      Rp {totalDepositQRIS.toLocaleString("id-ID")}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-xs">
                <div className="flex justify-between text-secondary-muted">
                  <span>Paket:</span>
                  <span className="font-semibold text-secondary text-right max-w-[180px]">
                    {activePackage.name}
                  </span>
                </div>
                <div className="flex justify-between text-secondary-muted">
                  <span>Tarif per {activePackage.unitLabel}:</span>
                  <span className="font-semibold text-secondary">
                    Rp {activePackage.depositAmount.toLocaleString("id-ID")}
                  </span>
                </div>
                <div className="flex justify-between text-secondary-muted">
                  <span>Jumlah Titik:</span>
                  <span className="font-semibold text-secondary">{unitCount}</span>
                </div>
                <div className="pt-3 border-t border-secondary/10 flex justify-between items-baseline">
                  <span className="font-bold text-secondary text-xs">Total Tanda Jadi QRIS:</span>
                  <span className="font-extrabold text-primary text-xl">
                    Rp {totalDepositQRIS.toLocaleString("id-ID")}
                  </span>
                </div>
              </div>
            )}

            <div className="mt-5 p-3 rounded-xl bg-secondary-container/40 border border-primary/20 text-[11px] text-secondary flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>
                Seluruh produk bergaransi resmi ATPM Indonesia dengan jaminan suku cadang asli &amp; dukungan SLA perbaikan 24/7.
              </span>
            </div>
          </div>

          {/* Pratinjau QRIS */}
          <div className="bg-white rounded-2xl border border-secondary/10 p-6 shadow-sm text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-muted block mb-2">
              Standar Pembayaran Nasional
            </span>
            <div className="relative w-40 h-40 mx-auto border border-secondary/15 rounded-xl p-2 bg-surface shadow-inner flex items-center justify-center">
              <Image
                src={siteConfig.qrisImage}
                alt="QRIS PT. Rahmat"
                width={140}
                height={140}
                className="object-contain"
              />
            </div>
            <p className="text-xs font-bold text-secondary mt-3">
              QRIS Resmi PT. RAHMAT ELECTRONICS INDONESIA
            </p>
            <p className="text-[11px] text-secondary-muted mt-1">
              BCA • Mandiri • BRI • BNI • GoPay • OVO • Dana • ShopeePay
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrderPage() {
  return (
    <div className="min-h-screen bg-surface py-12 px-4 sm:px-6 lg:px-8">
      <Suspense fallback={<div className="max-w-md mx-auto p-8 text-center text-xs text-secondary-muted">Memuat formulir pemesanan &amp; katalog item...</div>}>
        <OrderFormComponent />
      </Suspense>
    </div>
  );
}
