"use client";

import { useEffect, useState } from "react";
import { KeyRound, ShieldAlert, CheckCircle, AlertCircle, User, Mail, Shield } from "lucide-react";

export default function ProfileSecurityPage() {
  const [profile, setProfile] = useState<{ name: string; email: string; role: string } | null>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((data) => {
        if (data.user) setProfile(data.user);
      })
      .catch(() => {});
  }, []);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (newPassword !== confirmPassword) {
      setFeedback({ type: "error", message: "Konfirmasi password baru tidak cocok" });
      return;
    }

    if (newPassword.length < 6) {
      setFeedback({ type: "error", message: "Password baru minimal harus 6 karakter" });
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setFeedback({ type: "error", message: data.error || "Gagal mengubah password" });
      } else {
        setFeedback({
          type: "success",
          message: "Password Anda berhasil diperbarui! Kredensial akun kini aman.",
        });
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      }
    } catch {
      setFeedback({ type: "error", message: "Gagal terhubung ke server" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-3xl">
      {/* Header */}
      <div className="pb-6 border-b border-secondary/10">
        <span className="text-xs uppercase tracking-widest text-primary font-bold">
          Keamanan &amp; Akun
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-secondary tracking-tight mt-1">
          Pengaturan Profil &amp; Ganti Password
        </h1>
        <p className="text-xs sm:text-sm text-secondary-muted mt-1">
          Kelola informasi administrator Anda dan perbarui kata sandi untuk melindungi akses sistem.
        </p>
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-xl text-xs flex items-center justify-between gap-3 ${
            feedback.type === "success"
              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          <div className="flex items-center gap-2">
            {feedback.type === "success" ? (
              <CheckCircle className="w-4 h-4 text-emerald-600" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-600" />
            )}
            <span>{feedback.message}</span>
          </div>
          <button onClick={() => setFeedback(null)} className="text-xs font-bold hover:underline">
            Tutup
          </button>
        </div>
      )}

      {/* Profile Info Card */}
      <div className="bg-white p-6 rounded-2xl border border-secondary/10 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-secondary">
          Informasi Akun Saat Ini
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
          <div className="p-3.5 rounded-xl bg-surface-subdued flex items-center gap-3">
            <User className="w-5 h-5 text-primary shrink-0" />
            <div className="overflow-hidden">
              <span className="text-[10px] text-secondary-muted uppercase tracking-wider block">
                Nama Lengkap
              </span>
              <span className="text-xs font-bold text-secondary truncate block">
                {profile?.name || "Memuat..."}
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-surface-subdued flex items-center gap-3">
            <Mail className="w-5 h-5 text-primary shrink-0" />
            <div className="overflow-hidden">
              <span className="text-[10px] text-secondary-muted uppercase tracking-wider block">
                Alamat Email
              </span>
              <span className="text-xs font-bold text-secondary truncate block">
                {profile?.email || "Memuat..."}
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-surface-subdued flex items-center gap-3">
            <Shield className="w-5 h-5 text-primary shrink-0" />
            <div className="overflow-hidden">
              <span className="text-[10px] text-secondary-muted uppercase tracking-wider block">
                Tingkat Akses
              </span>
              <span className="text-xs font-bold text-secondary capitalize truncate block">
                {profile?.role || "Admin"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Change Password Card */}
      <div className="bg-white p-6 sm:p-7 rounded-2xl border border-secondary/10 shadow-sm space-y-5">
        <div className="flex items-center gap-3 pb-3 border-b border-secondary/10">
          <div className="w-9 h-9 rounded-xl bg-secondary-container/60 text-primary flex items-center justify-center shrink-0">
            <KeyRound className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-secondary">
              Formulir Pembaruan Kata Sandi
            </h2>
            <p className="text-xs text-secondary-muted">
              Masukkan password lama diikuti password baru minimal 6 karakter.
            </p>
          </div>
        </div>

        <form onSubmit={handleChangePassword} className="space-y-4 max-w-lg">
          <div>
            <label className="block text-xs font-semibold text-secondary mb-1">
              Password Saat Ini (Lama) *
            </label>
            <input
              type="password"
              required
              placeholder="Masukkan password saat ini (default: 123456)"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/15 text-xs sm:text-sm bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-secondary mb-1">
              Password Baru *
            </label>
            <input
              type="password"
              required
              minLength={6}
              placeholder="Minimal 6 karakter"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/15 text-xs sm:text-sm bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-secondary mb-1">
              Konfirmasi Password Baru *
            </label>
            <input
              type="password"
              required
              placeholder="Ulangi password baru Anda"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/15 text-xs sm:text-sm bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold text-xs transition-all shadow-sm disabled:opacity-50"
          >
            {submitting ? "Memperbarui..." : "Simpan Password Baru"}
          </button>
        </form>
      </div>
    </div>
  );
}

