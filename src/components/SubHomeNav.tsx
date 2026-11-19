import Link from "next/link";
import { siteConfig } from "@/config/site";
import {
  TableProperties,
  FolderGit2,
  Newspaper,
  HelpCircle,
  ArrowRight,
  Compass,
  QrCode,
  ShoppingBag,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  ShoppingBag,
  QrCode,
  TableProperties,
  FolderGit2,
  Newspaper,
  HelpCircle,
};

export default function SubHomeNav() {
  return (
    <nav
      aria-label="Navigasi Pintas Bagian Tambahan"
      className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 mb-8"
    >
      <div className="bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-6 border border-secondary/15 shadow-xl shadow-secondary/5">
        {/* Label Header */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-secondary/10">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <Compass className="w-4 h-4 text-primary" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-secondary font-data">
              Pintasan Bagian Khusus
            </span>
          </div>

          <span className="text-[11px] text-secondary-muted hidden sm:inline-block">
            Pilih tab bagian untuk langsung menuju fitur yang Anda inginkan
          </span>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {siteConfig.subHomeNavItems.map((item, idx) => {
            const Icon = iconMap[item.icon] || TableProperties;
            const isInternal = item.href.startsWith("/");

            const content = (
              <>
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-white group-hover:bg-primary text-primary group-hover:text-white flex items-center justify-center shrink-0 border border-secondary/10 group-hover:border-primary transition-colors duration-200 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs sm:text-sm font-bold text-secondary group-hover:text-primary transition-colors truncate">
                        {item.title}
                      </span>
                    </div>
                    <span className="text-[11px] text-secondary-muted truncate">
                      {item.subtitle}
                    </span>
                  </div>
                </div>

                <div className="w-7 h-7 rounded-full bg-white group-hover:bg-primary/10 text-secondary-muted group-hover:text-primary flex items-center justify-center shrink-0 transition-colors">
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </>
            );

            const cardClasses =
              "group p-3.5 sm:p-4 rounded-xl bg-surface-subdued hover:bg-white border border-secondary/10 hover:border-primary/40 shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-between gap-3 focus:outline-none focus:ring-2 focus:ring-primary";

            if (isInternal) {
              return (
                <Link key={idx} href={item.href} className={cardClasses}>
                  {content}
                </Link>
              );
            }

            return (
              <a key={idx} href={item.href} className={cardClasses}>
                {content}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
