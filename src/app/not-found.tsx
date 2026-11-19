import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ArrowLeft, Home, HelpCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-secondary-container text-primary flex items-center justify-center mb-6 shadow-sm">
        <HelpCircle className="w-8 h-8" />
      </div>
      <span className="text-xs uppercase tracking-widest text-primary font-bold">
        Error 404 • Halaman Tidak Ditemukan
      </span>
      <h1 className="text-3xl sm:text-4xl font-bold text-secondary tracking-tight mt-2 mb-3">
        Tautan yang Anda Tuju Tidak Tersedia
      </h1>
      <p className="text-sm text-secondary-muted max-w-md mb-8 leading-relaxed">
        Halaman yang Anda cari mungkin telah dipindahkan, dihapus, atau alamat URL yang Anda masukkan kurang tepat.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold text-sm transition-all shadow-md hover:shadow-lg"
      >
        <Home className="w-4 h-4" />
        <span>Kembali ke Beranda {siteConfig.name}</span>
      </Link>
    </div>
  );
}

