import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser, comparePassword, hashPassword } from "@/lib/auth";
import { db } from "@/lib/sheets";

interface UserRecord {
  id: string;
  password_hash: string;
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ success: false, error: "Akses tidak diizinkan. Silakan login terlebih dahulu." }, { status: 401 });
    }

    const { currentPassword, newPassword } = await req.json();
    if (!currentPassword || !newPassword) {
      return NextResponse.json({ success: false, error: "Password saat ini dan password baru wajib diisi" }, { status: 400 });
    }

    if (newPassword.length < 6) {
      return NextResponse.json({ success: false, error: "Password baru minimal 6 karakter" }, { status: 400 });
    }

    const userRecordRes = await db.findById<UserRecord>("Users", user.userId);
    const userRecord = userRecordRes.data;
    if (!userRecord) {
      return NextResponse.json({ success: false, error: "Data pengguna tidak ditemukan" }, { status: 404 });
    }

    const isMatch = await comparePassword(currentPassword, userRecord.password_hash);
    if (!isMatch) {
      return NextResponse.json({ success: false, error: "Password saat ini salah" }, { status: 400 });
    }

    const newHash = await hashPassword(newPassword);
    await db.update("Users", user.userId, {
      password_hash: newHash,
      updated_at: new Date().toISOString(),
    });

    return NextResponse.json({ success: true, message: "Password berhasil diperbarui!" });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Gagal memperbarui password";
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  }
}

