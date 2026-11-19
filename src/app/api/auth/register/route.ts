import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/sheets";
import { hashPassword } from "@/lib/auth";

interface UserRecord {
  id: string;
  email: string;
}

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, error: "Nama, email, dan password wajib diisi" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, error: "Password minimal 6 karakter" },
        { status: 400 }
      );
    }

    const cleanEmail = email.toLowerCase().trim();

    // Cek apakah email sudah terdaftar
    const existingUsers = await db.find<UserRecord>("Users", { email: cleanEmail });
    if (existingUsers.data && existingUsers.data.length > 0) {
      return NextResponse.json(
        { success: false, error: "Alamat email ini sudah terdaftar. Silakan login." },
        { status: 409 }
      );
    }

    // Hash password di server Next.js
    const passwordHash = await hashPassword(password);

    // Register selalu membuat akun dengan role 'user'
    const newUser = await db.insert("Users", {
      name: name.trim(),
      email: cleanEmail,
      password_hash: passwordHash,
      role_id: "role-user",
      status: "active",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    if (!newUser.success) {
      return NextResponse.json(
        { success: false, error: newUser.error || "Gagal membuat akun" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Akun berhasil didaftarkan! Silakan login.",
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Terjadi kesalahan pada server";
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  }
}

