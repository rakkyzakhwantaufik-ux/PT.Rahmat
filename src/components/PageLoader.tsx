"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Cpu, Zap } from "lucide-react";

export default function PageLoader() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(15);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Simulasi progress animasi masuk
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 20) + 10;
      });
    }, 120);

    const timer = setTimeout(() => {
      setProgress(100);
      setFadeOut(true);
      setTimeout(() => {
        setLoading(false);
      }, 500); // Durasi fade out
    }, 850);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  if (!loading) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#071B2B] text-white transition-opacity duration-500 ease-out select-none ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Background Tech Glow Accent */}
      <div className="absolute w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute w-64 h-64 bg-primary-fixed/10 rounded-full blur-2xl pointer-events-none -top-10" />

      <div className="relative z-10 flex flex-col items-center max-w-sm px-6 text-center">
        {/* Animated Brand Logo Container */}
        <div className="relative mb-6 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl">
          <div className="relative h-12 w-48 sm:w-52">
            <Image
              src={siteConfig.logo}
              alt={siteConfig.name}
              width={200}
              height={48}
              priority
              className="object-contain h-full w-auto brightness-0 invert"
            />
          </div>
          {/* Subtle animated circuit badge */}
          <div className="absolute -bottom-2.5 -right-2 bg-primary text-white p-1 rounded-full shadow-lg border border-primary-light/40 animate-bounce">
            <Zap className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Corporate Tagline */}
        <span className="text-[11px] uppercase tracking-widest text-primary-light font-bold mb-5 font-data flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-primary-light animate-spin" />
          <span>Solusi Elektronik &amp; Ekosistem TI</span>
        </span>

        {/* Futuristic Loading Progress Bar */}
        <div className="w-56 sm:w-64 h-2 bg-white/10 rounded-full overflow-hidden p-0.5 border border-white/10 shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-primary via-primary-light to-white rounded-full transition-all duration-200 ease-out shadow-[0_0_12px_rgba(22,125,141,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Progress Text */}
        <div className="flex items-center justify-between w-56 sm:w-64 mt-2 text-[11px] text-white/60 font-mono">
          <span>Memuat sistem...</span>
          <span className="font-bold text-primary-light">{Math.min(100, progress)}%</span>
        </div>
      </div>
    </div>
  );
}

