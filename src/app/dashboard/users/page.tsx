"use client";

import { useEffect, useState } from "react";
import {
  Users,
  Search,
  Shield,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  RefreshCw,
  UserCheck,
} from "lucide-react";

interface UserItem {
  id: string;
  name: string;
  email: string;
  role_id: string;
  roleName: string;
  status: string;
  created_at: string;
}

interface RoleItem {
  id: string;
  name: string;
}

export default function UsersManagementPage() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [roles, setRoles] = useState<RoleItem[]>([]);
  const [currentAdminId, setCurrentAdminId] = useState("");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  // Modal State
  const [editUser, setEditUser] = useState<UserItem | null>(null);
  const [newRoleId, setNewRoleId] = useState("");
  const [deleteUserId, setDeleteUserId] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const [uRes, rRes, meRes] = await Promise.all([
        fetch("/api/admin/users").then((r) => r.json()),
        fetch("/api/admin/roles").then((r) => r.json()),
        fetch("/api/auth/me").then((r) => r.json()),
      ]);

      if (uRes.success) setUsers(uRes.data);
      if (rRes.success) setRoles(rRes.data);
      if (meRes.user?.userId) setCurrentAdminId(meRes.user.userId);
    } catch {
      setFeedback({ type: "error", message: "Gagal memuat data pengguna" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleToggleStatus = async (user: UserItem) => {
    const nextStatus = user.status === "active" ? "inactive" : "active";
    setActionLoading(true);
    setFeedback(null);

    try {
      const res = await fetch(`/api/admin/users/${user.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setFeedback({ type: "error", message: data.error || "Gagal mengubah status" });
      } else {
        setFeedback({
          type: "success",
          message: `Status pengguna ${user.name} berhasil diubah menjadi ${nextStatus}`,
        });
        fetchUsers();
      }
    } catch {
      setFeedback({ type: "error", message: "Gagal terhubung ke server" });
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateRole = async () => {
    if (!editUser || !newRoleId) return;
    setActionLoading(true);
    setFeedback(null);

    try {
      const res = await fetch(`/api/admin/users/${editUser.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role_id: newRoleId }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setFeedback({ type: "error", message: data.error || "Gagal mengubah role" });
      } else {
        setFeedback({
          type: "success",
          message: `Role untuk ${editUser.name} berhasil diperbarui!`,
        });
        setEditUser(null);
        fetchUsers();
      }
    } catch {
      setFeedback({ type: "error", message: "Gagal terhubung ke server" });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteUser = async () => {
    if (!deleteUserId) return;
    setActionLoading(true);
    setFeedback(null);

    try {
      const res = await fetch(`/api/admin/users/${deleteUserId}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setFeedback({ type: "error", message: data.error || "Gagal menghapus user" });
      } else {
        setFeedback({ type: "success", message: "Pengguna berhasil dihapus." });
        setDeleteUserId(null);
        fetchUsers();
      }
    } catch {
      setFeedback({ type: "error", message: "Gagal terhubung ke server" });
    } finally {
      setActionLoading(false);
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-secondary/10">
        <div>
          <span className="text-xs uppercase tracking-widest text-primary font-bold">
            Otoritas &amp; Pengguna
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-secondary tracking-tight mt-1">
            Manajemen Pengguna
          </h1>
          <p className="text-xs sm:text-sm text-secondary-muted mt-1">
            Daftar akun terdaftar, pengaturan status aktif/nonaktif, dan penugasan peran.
          </p>
        </div>

        <button
          onClick={fetchUsers}
          disabled={loading}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-surface-subdued text-secondary font-semibold text-xs border border-secondary/15 transition-all shadow-sm w-fit"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>Segarkan Data</span>
        </button>
      </div>

      {/* Feedback banner */}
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

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-secondary/10 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-secondary-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama atau email pengguna..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-secondary/15 text-xs bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <span className="text-xs text-secondary-muted">
          Menampilkan <strong>{filteredUsers.length}</strong> pengguna
        </span>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl border border-secondary/10 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-secondary divide-y divide-secondary/10">
            <thead className="bg-surface-subdued text-secondary-muted uppercase text-[11px] font-bold tracking-wider">
              <tr>
                <th className="px-6 py-3.5">Nama &amp; Email</th>
                <th className="px-6 py-3.5">Peran / Role</th>
                <th className="px-6 py-3.5">Status Akun</th>
                <th className="px-6 py-3.5">Tanggal Bergabung</th>
                <th className="px-6 py-3.5 text-right">Tindakan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-secondary/10">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-secondary-muted">
                    <RefreshCw className="w-5 h-5 animate-spin mx-auto mb-2 text-primary" />
                    <span>Memuat data pengguna...</span>
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-secondary-muted">
                    Tidak ada pengguna yang cocok dengan pencarian.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => {
                  const isCurrentAdmin = user.id === currentAdminId;
                  const isActive = user.status === "active";

                  return (
                    <tr key={user.id} className="hover:bg-surface-subdued/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-secondary flex items-center gap-1.5">
                            <span>{user.name}</span>
                            {isCurrentAdmin && (
                              <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-bold">
                                Anda
                              </span>
                            )}
                          </span>
                          <span className="text-secondary-muted text-[11px] mt-0.5">{user.email}</span>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                            user.roleName === "admin"
                              ? "bg-secondary text-white"
                              : "bg-secondary-container/60 text-secondary"
                          }`}
                        >
                          <Shield className="w-3 h-3 text-primary-light" />
                          <span className="capitalize">{user.roleName}</span>
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                            isActive
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {isActive ? (
                            <CheckCircle className="w-3 h-3" />
                          ) : (
                            <XCircle className="w-3 h-3" />
                          )}
                          <span>{isActive ? "Aktif" : "Nonaktif"}</span>
                        </span>
                      </td>

                      <td className="px-6 py-4 text-secondary-muted text-[11px]">
                        {user.created_at
                          ? new Date(user.created_at).toLocaleDateString("id-ID", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                          : "-"}
                      </td>

                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => {
                              setEditUser(user);
                              setNewRoleId(user.role_id);
                            }}
                            className="px-2.5 py-1 rounded-lg text-xs font-semibold text-primary hover:bg-primary-fixed transition-colors"
                          >
                            Ubah Role
                          </button>

                          <button
                            onClick={() => handleToggleStatus(user)}
                            disabled={isCurrentAdmin || actionLoading}
                            title={isCurrentAdmin ? "Tidak dapat menonaktifkan akun sendiri" : ""}
                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors disabled:opacity-40 ${
                              isActive
                                ? "text-amber-700 hover:bg-amber-100"
                                : "text-emerald-700 hover:bg-emerald-100"
                            }`}
                          >
                            {isActive ? "Nonaktifkan" : "Aktifkan"}
                          </button>

                          <button
                            onClick={() => setDeleteUserId(user.id)}
                            disabled={isCurrentAdmin || actionLoading}
                            title={isCurrentAdmin ? "Tidak dapat menghapus akun sendiri" : ""}
                            className="p-1.5 text-secondary-muted hover:text-red-600 rounded-lg transition-colors disabled:opacity-40"
                            aria-label="Hapus Pengguna"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Role Modal */}
      {editUser && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-secondary/10 space-y-4">
            <h3 className="text-base font-bold text-secondary">
              Ubah Role untuk {editUser.name}
            </h3>
            <p className="text-xs text-secondary-muted">
              Pilih peran baru untuk pengguna ini. Peran menentukan tingkat hak akses di dalam sistem.
            </p>

            <div>
              <label className="block text-xs font-semibold text-secondary mb-1">
                Pilih Role
              </label>
              <select
                value={newRoleId}
                onChange={(e) => setNewRoleId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-secondary/15 text-xs bg-surface-subdued text-secondary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {roles.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                onClick={() => setEditUser(null)}
                className="px-4 py-2 text-xs font-semibold text-secondary hover:bg-surface-subdued rounded-lg"
              >
                Batal
              </button>
              <button
                onClick={handleUpdateRole}
                disabled={actionLoading}
                className="px-4 py-2 text-xs font-semibold text-white bg-primary hover:bg-primary-dark rounded-lg shadow-sm"
              >
                {actionLoading ? "Menyimpan..." : "Simpan Perubahan"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteUserId && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-secondary/10 space-y-4">
            <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
              <Trash2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-secondary">
                Konfirmasi Hapus Pengguna
              </h3>
              <p className="text-xs text-secondary-muted mt-1 leading-relaxed">
                Apakah Anda yakin ingin menghapus pengguna ini? Tindakan ini tidak dapat dibatalkan.
              </p>
            </div>
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                onClick={() => setDeleteUserId(null)}
                className="px-4 py-2 text-xs font-semibold text-secondary hover:bg-surface-subdued rounded-lg"
              >
                Batal
              </button>
              <button
                onClick={handleDeleteUser}
                disabled={actionLoading}
                className="px-4 py-2 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-sm"
              >
                {actionLoading ? "Menghapus..." : "Ya, Hapus Pengguna"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

