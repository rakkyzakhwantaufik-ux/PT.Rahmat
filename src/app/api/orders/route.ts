import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/sheets";

export const dynamic = "force-dynamic";

export interface OrderRecord {
  id: string;
  user_id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  service_type: string;
  unit_count: number;
  project_address: string;
  total_amount: number;
  payment_status: "menunggu_konfirmasi" | "dikonfirmasi" | "dibatalkan";
  notes?: string;
  created_at: string;
  updated_at: string;
}

export async function GET(req: NextRequest) {
  try {
    const session = await getCurrentUser();
    if (!session) {
      return NextResponse.json({ success: false, error: "Silakan masuk terlebih dahulu" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const statusFilter = searchParams.get("status");

    const filter: Record<string, unknown> = {};

    // Jika bukan admin, hanya boleh melihat pesanan miliknya sendiri
    if (session.role !== "admin") {
      filter.user_id = session.userId;
    }

    if (statusFilter && statusFilter !== "all") {
      filter.payment_status = statusFilter;
    }

    const ordersRes = await db.find<OrderRecord>("Orders", filter);
    // Urutkan pesanan terbaru di paling atas
    const sorted = (ordersRes.data || []).sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    return NextResponse.json({ success: true, data: sorted });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Gagal mengambil data pesanan";
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getCurrentUser();
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Silakan masuk ke akun Anda untuk membuat pesanan layanan." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const {
      customer_name,
      customer_phone,
      service_type,
      unit_count,
      project_address,
      total_amount,
      notes,
    } = body;

    // Server-side validation
    if (!customer_name || customer_name.trim().length < 2) {
      return NextResponse.json(
        { success: false, error: "Nama pemesan/instansi wajib diisi (minimal 2 karakter)." },
        { status: 400 }
      );
    }

    const phoneClean = (customer_phone || "").replace(/[^0-9+]/g, "");
    if (!phoneClean || phoneClean.length < 9) {
      return NextResponse.json(
        { success: false, error: "Nomor WhatsApp aktif wajib diisi dengan benar." },
        { status: 400 }
      );
    }

    if (!service_type || service_type.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: "Pilihan layanan/paket wajib dipilih." },
        { status: 400 }
      );
    }

    const countNum = parseInt(unit_count, 10);
    if (isNaN(countNum) || countNum < 1) {
      return NextResponse.json(
        { success: false, error: "Jumlah unit/kapasitas minimal 1." },
        { status: 400 }
      );
    }

    const amountNum = parseInt(total_amount, 10);
    if (isNaN(amountNum) || amountNum < 0) {
      return NextResponse.json(
        { success: false, error: "Nominal pembayaran tidak valid." },
        { status: 400 }
      );
    }

    // Generate kode tiket resmi unik: ORD-YYYYMMDD-XXXX
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderId = `ORD-${dateStr}-${randomSuffix}`;

    const newOrder: OrderRecord = {
      id: orderId,
      user_id: session.userId,
      customer_name: customer_name.trim(),
      customer_email: session.email,
      customer_phone: phoneClean,
      service_type: service_type.trim(),
      unit_count: countNum,
      project_address: (project_address || "").trim(),
      total_amount: amountNum,
      payment_status: "menunggu_konfirmasi",
      notes: (notes || "").trim(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const insertRes = await db.insert<OrderRecord>("Orders", newOrder as unknown as Record<string, unknown>);
    if (!insertRes.success) {
      return NextResponse.json(
        { success: false, error: insertRes.error || "Gagal menyimpan data pesanan." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: insertRes.data || newOrder,
      message: "Pesanan berhasil dibuat. Silakan selesaikan pembayaran QRIS.",
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Terjadi kesalahan saat memproses pesanan";
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  }
}

