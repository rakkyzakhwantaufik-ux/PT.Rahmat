import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/sheets";
import { OrderRecord } from "../route";

export const dynamic = "force-dynamic";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getCurrentUser();
    if (!session) {
      return NextResponse.json({ success: false, error: "Silakan masuk terlebih dahulu" }, { status: 401 });
    }

    const { id } = params;
    const res = await db.findById<OrderRecord>("Orders", id);
    if (!res.data) {
      return NextResponse.json({ success: false, error: "Tiket pesanan tidak ditemukan" }, { status: 404 });
    }

    // Hanya admin atau pemilik tiket yang boleh melihat
    if (session.role !== "admin" && res.data.user_id !== session.userId) {
      return NextResponse.json({ success: false, error: "Akses ditolak" }, { status: 403 });
    }

    return NextResponse.json({ success: true, data: res.data });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Gagal mengambil rincian pesanan";
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getCurrentUser();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ success: false, error: "Hanya administrator yang berwenang mengubah status pesanan" }, { status: 403 });
    }

    const { id } = params;
    const body = await req.json();

    const allowedStatuses = ["menunggu_konfirmasi", "dikonfirmasi", "dibatalkan"];
    if (body.payment_status && !allowedStatuses.includes(body.payment_status)) {
      return NextResponse.json({ success: false, error: "Status pembayaran tidak valid" }, { status: 400 });
    }

    const updateData: Record<string, unknown> = {
      updated_at: new Date().toISOString(),
    };

    if (body.payment_status !== undefined) {
      updateData.payment_status = body.payment_status;
    }
    if (body.notes !== undefined) {
      updateData.notes = body.notes;
    }

    const res = await db.update("Orders", id, updateData);
    if (!res.success) {
      return NextResponse.json({ success: false, error: res.error || "Gagal memperbarui status pesanan" }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      message: `Status pesanan #${id} berhasil diperbarui menjadi '${body.payment_status}'`,
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Terjadi kesalahan";
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  }
}

