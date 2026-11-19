"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Menu, X, ArrowRight, User, QrCode, ShoppingBag, LayoutDashboard } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<{ id: string; name: string; role: string } | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.user) {
          setUser(data.user);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-secondary/10 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <Link href="/" className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-primary rounded-lg p-1">
          <div className="relative h-10 w-36 sm:w-44 overflow-hidden flex items-center">
            <Image
              src={siteConfig.logo}
              alt={`Logo ${siteConfig.name}`}
              width={180}
              height={44}
              priority
              className="object-contain h-full w-auto"
            />
          </div>
        </Link>

        {/* Desktop Navigation - Ringkas & Rapi (Hanya 4 Menu Utama) */}
        <nav aria-label="Navigasi Utama" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {siteConfig.navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-2 rounded-lg text-sm font-medium text-secondary/80 hover:text-primary hover:bg-secondary-container/30 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <Link
              href={user.role === "admin" ? "/dashboard" : "/my-orders"}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-secondary bg-surface-subdued hover:bg-secondary-container/50 rounded-xl transition-colors border border-secondary/10"
              title={user.role === "admin" ? "Buka Dashboard Admin" : "Buka Pesanan Anda"}
            >
              <User className="w-3.5 h-3.5 text-primary" />
              <span className="max-w-[120px] truncate">{user.name}</span>
            </Link>
          ) : (
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-secondary hover:text-primary rounded-xl hover:bg-surface-subdued transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <User className="w-3.5 h-3.5 text-primary" />
              <span>Portal Masuk</span>
            </Link>
          )}

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-primary text-white hover:bg-primary-dark transition-all shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            <span>Konsultasi Proyek</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex lg:hidden items-center gap-2">
          {user ? (
            <Link
              href={user.role === "admin" ? "/dashboard" : "/my-orders"}
              className="p-2 text-primary bg-secondary-container/40 rounded-lg hover:bg-secondary-container/70"
              aria-label="Profil Akun"
            >
              <User className="w-5 h-5" />
            </Link>
          ) : (
            <Link
              href="/login"
              className="p-2 text-secondary hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary rounded-lg"
              aria-label="Masuk ke portal"
            >
              <User className="w-5 h-5" />
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="p-2 rounded-lg text-secondary hover:bg-surface-subdued focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-secondary/10 bg-white/95 backdrop-blur-lg px-4 pt-2 pb-6 space-y-2 shadow-lg animate-fadeIn">
          <nav aria-label="Navigasi Menu Mobile" className="flex flex-col space-y-1">
            {siteConfig.navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-medium text-secondary hover:text-primary hover:bg-secondary-container/40 transition-colors"
              >
                {item.label}
              </a>
            ))}

            <Link
              href="/order"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-base font-bold text-primary hover:bg-secondary-container/40 transition-colors flex items-center gap-2"
            >
              <QrCode className="w-5 h-5" />
              <span>Pesan Layanan &amp; QRIS</span>
            </Link>

            {user && (
              <Link
                href="/my-orders"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 transition-colors flex items-center gap-2"
              >
                <ShoppingBag className="w-5 h-5 text-emerald-600" />
                <span>Pesanan Anda</span>
              </Link>
            )}

            {user && user.role === "admin" && (
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-bold text-secondary hover:text-primary hover:bg-secondary-container/40 transition-colors flex items-center gap-2"
              >
                <LayoutDashboard className="w-5 h-5 text-primary" />
                <span>Dashboard Admin</span>
              </Link>
            )}
          </nav>

          <div className="pt-4 border-t border-secondary/10 flex flex-col gap-2">
            {!user && (
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-secondary bg-surface-subdued rounded-xl hover:bg-secondary-container/50"
              >
                <User className="w-4 h-4 text-primary" />
                <span>Portal Masuk / Login</span>
              </Link>
            )}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-white bg-primary rounded-xl hover:bg-primary-dark shadow-sm"
            >
              <span>Konsultasi Proyek</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
