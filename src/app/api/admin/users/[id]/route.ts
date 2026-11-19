import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/sheets";

export const dynamic = "force-dynamic";

interface UserRecord {
  id: string;
  role_id: string;
  status: string;
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getCurrentUser();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ success: false, error: "Akses ditolak" }, { status: 403 });
    }

    const { id } = params;
    const body = await req.json();

    // Proteksi: Admin tidak boleh menonaktifkan dirinya sendiri
    if (session.userId === id && body.status && body.status !== "active") {
      return NextResponse.json(
        { success: false, error: "Anda tidak dapat menonaktifkan akun admin Anda sendiri." },
        { status: 400 }
      );
    }

    // Jika ingin mengubah role atau status admin, pastikan bukan admin terakhir
    if (body.role_id || (body.status && body.status !== "active")) {
      const allUsersRes = await db.find<UserRecord>("Users");
      const activeAdmins = (allUsersRes.data || []).filter(
        (u) => (u.role_id === "role-admin" || u.role_id === "admin") && u.status === "active"
      );

      const targetIsAdmin = activeAdmins.some((u) => u.id === id);
      if (targetIsAdmin && activeAdmins.length <= 1) {
        if ((body.role_id && body.role_id !== "role-admin") || body.status === "inactive") {
          return NextResponse.json(
            { success: false, error: "Tidak dapat mengubah status admin terakhir di sistem." },
            { status: 400 }
          );
        }
      }
    }

    const updateData: Record<string, unknown> = {};
    if (body.status !== undefined) updateData.status = body.status;
    if (body.role_id !== undefined) updateData.role_id = body.role_id;
    if (body.name !== undefined) updateData.name = body.name;

    const res = await db.update("Users", id, updateData);
    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || "Gagal memperbarui user" }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: "Data pengguna berhasil diperbarui" });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Terjadi kesalahan";
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getCurrentUser();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ success: false, error: "Akses ditolak" }, { status: 403 });
    }

    const { id } = params;

    // Proteksi: Admin tidak boleh menghapus dirinya sendiri
    if (session.userId === id) {
      return NextResponse.json(
        { success: false, error: "Anda tidak dapat menghapus akun admin yang sedang Anda gunakan." },
        { status: 400 }
      );
    }

    // Proteksi: Cek apakah target adalah admin terakhir
    const allUsersRes = await db.find<UserRecord>("Users");
    const activeAdmins = (allUsersRes.data || []).filter(
      (u) => u.role_id === "role-admin" || u.role_id === "admin"
    );

    if (activeAdmins.some((u) => u.id === id) && activeAdmins.length <= 1) {
      return NextResponse.json(
        { success: false, error: "Tidak dapat menghapus admin terakhir di sistem." },
        { status: 400 }
      );
    }

    const res = await db.delete("Users", id);
    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || "Gagal menghapus user" }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: "Pengguna berhasil dihapus" });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Terjadi kesalahan";
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  }
}

