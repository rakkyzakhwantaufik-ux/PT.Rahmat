"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import {
  Users,
  ShieldCheck,
  Newspaper,
  Database,
  ArrowRight,
  ShieldAlert,
  PlusCircle,
  ExternalLink,
  CheckCircle2,
  ShoppingCart,
} from "lucide-react";

export default function DashboardOverviewPage() {
  const [stats, setStats] = useState({
    usersCount: 0,
    rolesCount: 0,
    newsCount: 0,
    ordersCount: 0,
    pendingOrdersCount: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [usersRes, rolesRes, newsRes, ordersRes] = await Promise.all([
          fetch("/api/admin/users").then((r) => r.json()),
          fetch("/api/admin/roles").then((r) => r.json()),
          fetch("/api/news?all=true").then((r) => r.json()),
          fetch("/api/orders").then((r) => r.json()),
        ]);

        const ordersList = ordersRes.data || [];
        const pendingCount = ordersList.filter(
          (o: { payment_status: string }) => o.payment_status === "menunggu_konfirmasi"
        ).length;

        setStats({
          usersCount: usersRes.data ? usersRes.data.length : 0,
          rolesCount: rolesRes.data ? rolesRes.data.length : 0,
          newsCount: newsRes.data ? newsRes.data.length : 0,
          ordersCount: ordersList.length,
          pendingOrdersCount: pendingCount,
        });
      } catch {
        // Fallback
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-secondary/10">
        <div>
          <span className="text-xs uppercase tracking-widest text-primary font-bold">
            Portal Administrasi Terpadu
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-secondary tracking-tight mt-1">
            Dashboard {siteConfig.name}
          </h1>
          <p className="text-xs sm:text-sm text-secondary-muted mt-1">
            Pantau akun pengguna, hak akses peran, serta publikasi artikel dan wawasan teknologi.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/dashboard/news"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold text-xs shadow-sm transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Tulis Berita Baru</span>
          </Link>
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-surface-subdued text-secondary font-semibold text-xs border border-secondary/15 transition-all shadow-sm"
          >
            <ExternalLink className="w-4 h-4 text-primary" />
            <span>Pratinjau Web</span>
          </Link>
        </div>
      </div>

      {/* Security Alert: Weak Default Admin Password Warning */}
      <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-start gap-3.5">
          <ShieldAlert className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-bold">Peringatan Keamanan Kredensial Awal</span>
            <span className="text-xs text-amber-800 leading-relaxed">
              Website diinisiasi dengan password admin bawaan (<strong>123456</strong>). Untuk keamanan data perusahaan, pastikan Anda mengganti password ini sebelum website dipublikasikan ke publik.
            </span>
          </div>
        </div>

        <Link
          href="/dashboard/profile"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs shrink-0 transition-colors shadow-sm"
        >
          <span>Ganti Password Sekarang</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Users Card */}
        <div className="bg-white p-6 rounded-2xl border border-secondary/10 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-secondary-container/60 text-primary flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-muted bg-surface-subdued px-2.5 py-1 rounded-full">
              Pengguna
            </span>
          </div>
          <div>
            <span className="text-3xl font-extrabold text-secondary font-data">
              {loading ? "..." : stats.usersCount}
            </span>
            <p className="text-xs text-secondary-muted mt-1">Total Akun Terdaftar</p>
          </div>
          <Link
            href="/dashboard/users"
            className="mt-4 pt-3 border-t border-secondary/10 inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-dark transition-colors"
          >
            <span>Kelola Pengguna</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Roles Card */}
        <div className="bg-white p-6 rounded-2xl border border-secondary/10 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-secondary-container/60 text-primary flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-muted bg-surface-subdued px-2.5 py-1 rounded-full">
              Otoritas
            </span>
          </div>
          <div>
            <span className="text-3xl font-extrabold text-secondary font-data">
              {loading ? "..." : stats.rolesCount}
            </span>
            <p className="text-xs text-secondary-muted mt-1">Role &amp; Hak Akses</p>
          </div>
          <Link
            href="/dashboard/roles"
            className="mt-4 pt-3 border-t border-secondary/10 inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-dark transition-colors"
          >
            <span>Kelola Role</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* News Card */}
        <div className="bg-white p-6 rounded-2xl border border-secondary/10 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-secondary-container/60 text-primary flex items-center justify-center">
              <Newspaper className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-muted bg-surface-subdued px-2.5 py-1 rounded-full">
              Artikel
            </span>
          </div>
          <div>
            <span className="text-3xl font-extrabold text-secondary font-data">
              {loading ? "..." : stats.newsCount}
            </span>
            <p className="text-xs text-secondary-muted mt-1">Berita &amp; Publikasi</p>
          </div>
          <Link
            href="/dashboard/news"
            className="mt-4 pt-3 border-t border-secondary/10 inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-dark transition-colors"
          >
            <span>Kelola Berita</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Orders Card */}
        <div className="bg-white p-6 rounded-2xl border border-secondary/10 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-secondary-container/60 text-primary flex items-center justify-center">
              <ShoppingCart className="w-6 h-6" />
            </div>
            {stats.pendingOrdersCount > 0 ? (
              <span className="text-[11px] font-bold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-full">
                {stats.pendingOrdersCount} Baru
              </span>
            ) : (
              <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-muted bg-surface-subdued px-2.5 py-1 rounded-full">
                Pesanan
              </span>
            )}
          </div>
          <div>
            <span className="text-3xl font-extrabold text-secondary font-data">
              {loading ? "..." : stats.ordersCount}
            </span>
            <p className="text-xs text-secondary-muted mt-1">Tiket Pesanan QRIS</p>
          </div>
          <Link
            href="/dashboard/orders"
            className="mt-4 pt-3 border-t border-secondary/10 inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-primary-dark transition-colors"
          >
            <span>Kelola Pesanan</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Quick Setup & Architecture Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 sm:p-7 rounded-2xl border border-secondary/10 shadow-sm flex flex-col gap-4">
          <h3 className="text-base font-bold text-secondary">
            Struktur Database Google Spreadsheet
          </h3>
          <p className="text-xs sm:text-sm text-secondary-muted leading-relaxed">
            Data tersimpan pada sheet terpisah:
          </p>
          <div className="space-y-2.5">
            <div className="p-3 rounded-xl bg-surface-subdued text-xs flex items-center justify-between">
              <span className="font-bold text-secondary">Sheet 1: Roles</span>
              <span className="text-secondary-muted font-mono">id, name, permissions, is_system</span>
            </div>
            <div className="p-3 rounded-xl bg-surface-subdued text-xs flex items-center justify-between">
              <span className="font-bold text-secondary">Sheet 2: Users</span>
              <span className="text-secondary-muted font-mono">id, name, email, password_hash, role_id, status</span>
            </div>
            <div className="p-3 rounded-xl bg-surface-subdued text-xs flex items-center justify-between">
              <span className="font-bold text-secondary">Sheet 3: News</span>
              <span className="text-secondary-muted font-mono">id, title, slug, excerpt, content, thumbnail_path</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 sm:p-7 rounded-2xl border border-secondary/10 shadow-sm flex flex-col justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-secondary">
              Petunjuk Upload Media Lokal
            </h3>
            <p className="text-xs sm:text-sm text-secondary-muted leading-relaxed mt-1">
              Saat Anda membuat atau mengedit berita dengan foto thumbnail, file gambar disimpan di folder lokal <code className="bg-surface-subdued px-1.5 py-0.5 rounded font-mono text-xs">public/uploads/news/</code> dan hanya path relatifnya yang dicatat ke spreadsheet.
            </p>
            <div className="mt-4 p-3.5 rounded-xl bg-blue-50/60 border border-blue-200/60 text-xs text-blue-900 leading-relaxed">
              <strong>Catatan Deployment:</strong> Saat di-deploy ke Vercel di Step 4, sistem penyimpanan ini sudah diabstraksikan melalui modul terpusat sehingga mudah dipindahkan ke cloud storage (seperti Vercel Blob) bila diinginkan.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

