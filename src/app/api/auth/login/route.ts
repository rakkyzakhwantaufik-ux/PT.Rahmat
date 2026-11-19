import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/sheets";
import { comparePassword, signSessionToken, SESSION_COOKIE_NAME } from "@/lib/auth";

interface UserRecord {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  role_id: string;
  status: string;
}

interface RoleRecord {
  id: string;
  name: string;
}

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: "Email dan password wajib diisi" },
        { status: 400 }
      );
    }

    // Cari user berdasarkan email
    const usersRes = await db.find<UserRecord>("Users", { email: email.toLowerCase().trim() });
    const user = usersRes.data?.[0];

    if (!user) {
      return NextResponse.json(
        { success: false, error: "Email atau password tidak sesuai" },
        { status: 401 }
      );
    }

    if (user.status === "inactive" || user.status === "banned") {
      return NextResponse.json(
        { success: false, error: "Akun ini sedang dinonaktifkan oleh administrator" },
        { status: 403 }
      );
    }

    // Verifikasi hash password
    const isPasswordValid = await comparePassword(password, user.password_hash);
    if (!isPasswordValid) {
      return NextResponse.json(
        { success: false, error: "Email atau password tidak sesuai" },
        { status: 401 }
      );
    }

    // Ambil nama role
    let roleName = "user";
    if (user.role_id) {
      const roleRes = await db.findById<RoleRecord>("Roles", user.role_id);
      if (roleRes.data?.name) {
        roleName = roleRes.data.name;
      } else if (user.role_id === "role-admin" || user.role_id === "admin") {
        roleName = "admin";
      }
    }

    // Buat JWT token
    const token = await signSessionToken({
      userId: user.id,
      name: user.name,
      email: user.email,
      role: roleName,
    });

    const response = NextResponse.json({
      success: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: roleName,
      },
    });

    // Pasang HTTP-Only Cookie
    response.cookies.set({
      name: SESSION_COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 hari
    });

    return response;
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Terjadi kesalahan pada server";
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  }
}

