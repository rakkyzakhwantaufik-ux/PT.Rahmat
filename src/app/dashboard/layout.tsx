"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { siteConfig } from "@/config/site";
import {
  LayoutDashboard,
  Users,
  Shield,
  Newspaper,
  KeyRound,
  LogOut,
  ExternalLink,
  Menu,
  X,
  UserCheck,
  ShoppingCart,
} from "lucide-react";

const navItems = [
  { label: "Ringkasan", href: "/dashboard", icon: LayoutDashboard },
  { label: "Manajemen Pesanan", href: "/dashboard/orders", icon: ShoppingCart },
  { label: "Manajemen User", href: "/dashboard/users", icon: Users },
  { label: "Manajemen Role", href: "/dashboard/roles", icon: Shield },
  { label: "Kelola Berita", href: "/dashboard/news", icon: Newspaper },
  { label: "Keamanan & Password", href: "/dashboard/profile", icon: KeyRound },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [userName, setUserName] = useState("Administrator");

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        if (data.user?.name) {
          setUserName(data.user.name);
        }
      })
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/login");
      router.refresh();
    } catch {
      router.push("/login");
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-secondary text-white border-r border-white/10 shrink-0">
        {/* Brand */}
        <div className="h-20 px-6 flex items-center justify-between border-b border-white/10">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="relative h-8 w-32">
              <Image
                src={siteConfig.logo}
                alt={siteConfig.name}
                width={140}
                height={36}
                priority
                className="object-contain h-full w-auto brightness-0 invert"
              />
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-primary text-white shadow-sm"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-primary-light"}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User profile & logout strip */}
        <div className="p-4 border-t border-white/10 flex flex-col gap-3 bg-secondary/80">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary-light/40 flex items-center justify-center text-primary-light">
              <UserCheck className="w-4 h-4" />
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-xs font-bold text-white truncate">{userName}</span>
              <span className="text-[10px] text-primary-light font-semibold uppercase tracking-wider">
                Administrator
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/70 hover:text-white transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Lihat Web</span>
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-300 hover:text-red-200 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="md:hidden h-16 bg-secondary text-white px-4 flex items-center justify-between border-b border-white/10 sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="p-1.5 rounded-lg text-white hover:bg-white/10"
            aria-label="Buka menu navigasi dashboard"
          >
            {mobileSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <div className="relative h-7 w-28">
            <Image
              src={siteConfig.logo}
              alt={siteConfig.name}
              width={120}
              height={30}
              className="object-contain h-full w-auto brightness-0 invert"
            />
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="p-2 text-red-300 hover:text-red-200"
          aria-label="Keluar dari akun"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </header>

      {/* Mobile Drawer */}
      {mobileSidebarOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex">
          <div className="w-64 bg-secondary text-white flex flex-col h-full shadow-2xl">
            <div className="h-16 px-4 flex items-center justify-between border-b border-white/10">
              <span className="text-xs font-bold uppercase tracking-wider text-primary-light">
                Menu Dashboard
              </span>
              <button
                onClick={() => setMobileSidebarOpen(false)}
                className="p-1 text-white hover:bg-white/10 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold ${
                      isActive ? "bg-primary text-white" : "text-white/70 hover:bg-white/5"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-white/10">
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold bg-red-500/20 text-red-200 rounded-lg"
              >
                <LogOut className="w-4 h-4" />
                <span>Keluar Akun</span>
              </button>
            </div>
          </div>
          <div className="flex-1" onClick={() => setMobileSidebarOpen(false)} />
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">{children}</div>
      </main>
    </div>
  );
}

