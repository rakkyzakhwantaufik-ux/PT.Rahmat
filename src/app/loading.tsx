import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Cpu } from "lucide-react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#071B2B] text-white">
      <div className="relative mb-5 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
        <div className="relative h-10 w-44">
          <Image
            src={siteConfig.logo}
            alt={siteConfig.name}
            width={180}
            height={40}
            priority
            className="object-contain h-full w-auto brightness-0 invert"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-primary-light font-bold font-data">
        <Cpu className="w-4 h-4 animate-spin text-primary-light" />
        <span>Menyiapkan Halaman...</span>
      </div>

      <div className="w-48 h-1.5 bg-white/10 rounded-full overflow-hidden mt-4">
        <div className="h-full bg-primary rounded-full animate-pulse w-3/4" />
      </div>
    </div>
  );
}

