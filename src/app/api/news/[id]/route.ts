import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/sheets";
import { deleteFile } from "@/lib/storage";

export const dynamic = "force-dynamic";

interface NewsRecord {
  id: string;
  thumbnail_path: string;
}

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const res = await db.findById<NewsRecord>("News", id);
    if (!res.data) {
      return NextResponse.json({ success: false, error: "Artikel tidak ditemukan" }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: res.data });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Gagal mengambil detail berita";
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getCurrentUser();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ success: false, error: "Akses ditolak" }, { status: 403 });
    }

    const { id } = params;
    const body = await req.json();

    const updateData: Record<string, unknown> = {};
    if (body.title !== undefined) updateData.title = body.title.trim();
    if (body.excerpt !== undefined) updateData.excerpt = body.excerpt.trim();
    if (body.content !== undefined) updateData.content = body.content.trim();
    if (body.status !== undefined) updateData.status = body.status;
    if (body.thumbnail_path !== undefined) updateData.thumbnail_path = body.thumbnail_path;

    const res = await db.update("News", id, updateData);
    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || "Gagal memperbarui berita" }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: "Berita berhasil diperbarui" });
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

    // Ambil data sebelum dihapus untuk mengecek apakah ada file thumbnail lokal yang perlu dihapus
    const existing = await db.findById<NewsRecord>("News", id);
    if (existing.data?.thumbnail_path) {
      await deleteFile(existing.data.thumbnail_path);
    }

    const res = await db.delete("News", id);
    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || "Gagal menghapus berita" }, { status: 400 });
    }

    return NextResponse.json({ success: true, message: "Berita berhasil dihapus" });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Terjadi kesalahan";
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  }
}

