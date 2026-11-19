"use client";

import { useEffect, useState } from "react";
import { Shield, Plus, Check, RefreshCw, AlertCircle, CheckCircle } from "lucide-react";

interface RoleItem {
  id: string;
  name: string;
  description: string;
  permissions: string;
  is_system: string;
  created_at: string;
}

export default function RolesManagementPage() {
  const [roles, setRoles] = useState<RoleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  // Create Modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [roleName, setRoleName] = useState("");
  const [roleDesc, setRoleDesc] = useState("");
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>(["read_profile"]);
  const [submitting, setSubmitting] = useState(false);

  const fetchRoles = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/roles");
      const data = await res.json();
      if (data.success) {
        setRoles(data.data);
      }
    } catch {
      setFeedback({ type: "error", message: "Gagal memuat data peran" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  const handleCreateRole = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roleName.trim()) return;

    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/admin/roles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: roleName.trim(),
          description: roleDesc.trim(),
          permissions: selectedPermissions,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setFeedback({ type: "error", message: data.error || "Gagal membuat role" });
      } else {
        setFeedback({ type: "success", message: `Role '${roleName}' berhasil dibuat!` });
        setShowAddModal(false);
        setRoleName("");
        setRoleDesc("");
        setSelectedPermissions(["read_profile"]);
        fetchRoles();
      }
    } catch {
      setFeedback({ type: "error", message: "Gagal terhubung ke server" });
    } finally {
      setSubmitting(false);
    }
  };

  const togglePermission = (perm: string) => {
    if (selectedPermissions.includes(perm)) {
      setSelectedPermissions(selectedPermissions.filter((p) => p !== perm));
    } else {
      setSelectedPermissions([...selectedPermissions, perm]);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-secondary/10">
        <div>
          <span className="text-xs uppercase tracking-widest text-primary font-bold">
            Otoritas Sistem
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-secondary tracking-tight mt-1">
            Manajemen Peran &amp; Hak Akses (Roles)
          </h1>
          <p className="text-xs sm:text-sm text-secondary-muted mt-1">
            Konfigurasi tingkat otoritas pengguna. Role bawaan sistem dilindungi dari perubahan tidak sengaja.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white font-semibold text-xs shadow-sm transition-all w-fit"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Role Baru</span>
        </button>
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

      {/* Roles Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full py-12 text-center text-secondary-muted">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-primary" />
            <span>Memuat data peran...</span>
          </div>
        ) : (
          roles.map((role) => {
            const isSystem = role.is_system === "true";
            let permsArray: string[] = [];
            try {
              permsArray = JSON.parse(role.permissions);
            } catch {
              permsArray = [role.permissions];
            }

            return (
              <div
                key={role.id}
                className="bg-white rounded-2xl p-6 border border-secondary/10 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-secondary-container/60 text-primary flex items-center justify-center">
                      <Shield className="w-5 h-5" />
                    </div>
                    {isSystem ? (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-secondary/10 text-secondary px-2.5 py-1 rounded-full">
                        Role Bawaan Sistem
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-primary/10 text-primary px-2.5 py-1 rounded-full">
                        Role Kustom
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-secondary capitalize mb-1">
                    {role.name}
                  </h3>
                  <p className="text-xs text-secondary-muted leading-relaxed mb-4">
                    {role.description || "Tidak ada deskripsi khusus."}
                  </p>

                  <div className="pt-3 border-t border-secondary/10">
                    <span className="text-[11px] font-bold text-secondary uppercase tracking-wider block mb-2">
                      Hak Akses Terdaftar:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {permsArray.map((perm, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md bg-surface-subdued text-secondary font-mono text-[10px]"
                        >
                          {perm}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-secondary/10 text-[11px] text-secondary-muted flex items-center justify-between">
                  <span>ID: <code className="font-mono text-[10px]">{role.id}</code></span>
                  {isSystem && <span className="font-semibold text-secondary-muted">Dilindungi</span>}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Role Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-secondary/10 space-y-4">
            <h3 className="text-base font-bold text-secondary">
              Tambah Role Pengguna Baru
            </h3>

            <form onSubmit={handleCreateRole} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-secondary mb-1">
                  Nama Role *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: manager / editor"
                  value={roleName}
                  onChange={(e) => setRoleName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-secondary/15 text-xs bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-secondary mb-1">
                  Deskripsi Tanggung Jawab
                </label>
                <textarea
                  rows={2}
                  placeholder="Deskripsi singkat wewenang peran ini..."
                  value={roleDesc}
                  onChange={(e) => setRoleDesc(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-secondary/15 text-xs bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-secondary mb-1.5">
                  Pilih Permission Hak Akses:
                </label>
                <div className="space-y-2">
                  {[
                    { id: "read_profile", label: "Melihat Profil & Katalog Produk" },
                    { id: "order", label: "Melakukan Pemesanan / Tiket Booking" },
                    { id: "manage_news", label: "Membuat & Mengedit Berita" },
                  ].map((perm) => (
                    <label
                      key={perm.id}
                      className="flex items-center gap-2 p-2 rounded-lg bg-surface-subdued cursor-pointer text-xs hover:bg-surface-subdued/80"
                    >
                      <input
                        type="checkbox"
                        checked={selectedPermissions.includes(perm.id)}
                        onChange={() => togglePermission(perm.id)}
                        className="rounded text-primary focus:ring-primary"
                      />
                      <span>{perm.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3 border-t border-secondary/10">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-secondary hover:bg-surface-subdued rounded-lg"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 text-xs font-semibold text-white bg-primary hover:bg-primary-dark rounded-lg shadow-sm"
                >
                  {submitting ? "Menyimpan..." : "Buat Role"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

