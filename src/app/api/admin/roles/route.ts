import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/sheets";

export const dynamic = "force-dynamic";

interface RoleRecord {
  id: string;
  name: string;
  description: string;
  permissions: string;
  is_system: string;
  created_at: string;
}

export async function GET() {
  try {
    const session = await getCurrentUser();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ success: false, error: "Akses ditolak" }, { status: 403 });
    }

    const rolesRes = await db.find<RoleRecord>("Roles");
    return NextResponse.json({ success: true, data: rolesRes.data || [] });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Gagal mengambil data role";
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getCurrentUser();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ success: false, error: "Akses ditolak" }, { status: 403 });
    }

    const { name, description, permissions } = await req.json();
    if (!name) {
      return NextResponse.json({ success: false, error: "Nama role wajib diisi" }, { status: 400 });
    }

    const cleanName = name.trim().toLowerCase();

    // Cek duplikasi
    const existing = await db.find<RoleRecord>("Roles", { name: cleanName });
    if (existing.data && existing.data.length > 0) {
      return NextResponse.json({ success: false, error: "Nama role ini sudah ada" }, { status: 409 });
    }

    const newRole = await db.insert("Roles", {
      name: cleanName,
      description: (description || "").trim(),
      permissions: JSON.stringify(permissions || ["read_profile"]),
      is_system: "false",
      created_at: new Date().toISOString(),
    });

    return NextResponse.json({ success: true, data: newRole.data });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Gagal membuat role";
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  }
}

