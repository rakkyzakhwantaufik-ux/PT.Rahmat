import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/sheets";

export const dynamic = "force-dynamic";

interface UserRecord {
  id: string;
  name: string;
  email: string;
  role_id: string;
  status: string;
  created_at: string;
  updated_at: string;
}

interface RoleRecord {
  id: string;
  name: string;
  description: string;
}

export async function GET() {
  try {
    const session = await getCurrentUser();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ success: false, error: "Akses ditolak: Hanya admin yang diizinkan" }, { status: 403 });
    }

    const [usersRes, rolesRes] = await Promise.all([
      db.find<UserRecord>("Users"),
      db.find<RoleRecord>("Roles"),
    ]);

    const rolesMap = new Map((rolesRes.data || []).map((r) => [r.id, r.name]));

    const users = (usersRes.data || []).map((u) => ({
      id: u.id,
      name: u.name,
      email: u.email,
      role_id: u.role_id,
      roleName: rolesMap.get(u.role_id) || (u.role_id === "role-admin" ? "admin" : "user"),
      status: u.status || "active",
      created_at: u.created_at,
    }));

    return NextResponse.json({ success: true, data: users });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Gagal mengambil data user";
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  }
}

