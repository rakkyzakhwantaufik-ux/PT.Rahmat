import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/sheets";

export const dynamic = "force-dynamic";

interface NewsRecord {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  thumbnail_path: string;
  status: string;
  author_id: string;
  created_at: string;
  updated_at: string;
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const showAll = searchParams.get("all") === "true";

    const filter: Record<string, unknown> = {};
    if (!showAll) {
      filter.status = "published";
    }

    const newsRes = await db.find<NewsRecord>("News", filter);
    return NextResponse.json({ success: true, data: newsRes.data || [] });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Gagal mengambil daftar berita";
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getCurrentUser();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ success: false, error: "Akses ditolak" }, { status: 403 });
    }

    const { title, excerpt, content, thumbnail_path, status } = await req.json();

    if (!title || !content) {
      return NextResponse.json(
        { success: false, error: "Judul dan isi konten artikel wajib diisi" },
        { status: 400 }
      );
    }

    // Generate safe slug
    const baseSlug = title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const slug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

    const newArticle = await db.insert<NewsRecord>("News", {
      title: title.trim(),
      slug: slug,
      excerpt: (excerpt || "").trim() || title.substring(0, 140),
      content: content.trim(),
      thumbnail_path: thumbnail_path || "",
      status: status || "published",
      author_id: session.userId,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    return NextResponse.json({ success: true, data: newArticle.data });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Gagal menambahkan berita";
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  }
}

