import fs from "fs/promises";
import path from "path";

export interface DBResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL?.trim();
const APPS_SCRIPT_SECRET = process.env.APPS_SCRIPT_SECRET?.trim() || "";

const LOCAL_DB_FILE = path.join(process.cwd(), "data", "local_mock_db.json");

// Data awal lokal jika Apps Script belum terhubung
const INITIAL_LOCAL_DATA = {
  Roles: [
    {
      id: "role-admin",
      name: "admin",
      description: "Akses penuh ke dashboard, manajemen user, role, dan publikasi berita",
      permissions: JSON.stringify(["all"]),
      is_system: "true",
      created_at: new Date().toISOString(),
    },
    {
      id: "role-user",
      name: "user",
      description: "Pengguna reguler / klien yang terdaftar di portal",
      permissions: JSON.stringify(["read_profile", "order"]),
      is_system: "true",
      created_at: new Date().toISOString(),
    },
  ],
  Users: [
    {
      id: "user-admin-default",
      name: "Administrator Utama",
      email: "admin@gmail.com",
      password_hash: "$2a$10$VKd.3/7sAd6bllEasMvxjeLtpgVHKmWaE0JHoopHcxjNJgMRIAyOq", // bcrypt untuk "123456"
      role_id: "role-admin",
      status: "active",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ],
  News: [
    {
      id: "news-initial-1",
      title: "Transformasi Smart Office: Mengapa Layar Interaktif Menggantikan Proyektor Konvensional",
      slug: "transformasi-smart-office-layar-interaktif",
      excerpt: "Panduan komprehensif mengoptimalkan ruang kolaborasi bisnis masa kini dengan display multi-touch generasi terbaru, integrasi cloud meeting, dan efisiensi daya.",
      content: "Di era kerja hibrida, ruang pertemuan korporat membutuhkan perangkat yang responsif dan terhubung langsung dengan ekosistem digital. Layar sentuh interaktif tidak hanya menyajikan gambar yang tajam pada pencahayaan terang, namun juga memungkinkan anotasi waktu nyata dan sinkronisasi instan ke cloud.",
      thumbnail_path: "",
      status: "published",
      author_id: "user-admin-default",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "news-initial-2",
      title: "5 Cara Memastikan Perangkat Elektronik Hemat Listrik & Awet hingga 10 Tahun",
      slug: "cara-memastikan-perangkat-elektronik-hemat-listrik",
      excerpt: "Tips praktis tentang manajemen fluktuasi tegangan listrik, penggunaan stabilizer pintar, dan jadwal pembersihan filter sistem pendingin.",
      content: "Sebagian besar kerusakan prematur pada alat elektronik di Indonesia disebabkan oleh ketidakstabilan pasokan listrik serta penumpukan debu pada ventilasi mesin pendingin. Melalui penerapan stabilizer berkualitas dan inspeksi berkala, umur pakai komponen daya dapat diperpanjang secara signifikan.",
      thumbnail_path: "",
      status: "published",
      author_id: "user-admin-default",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: "news-initial-3",
      title: "PT. Rahmat Perluas Jaringan Service Center di 5 Kota Besar Indonesia",
      slug: "ekspansi-service-center-5-kota",
      excerpt: "Peningkatan standar Service Level Agreement (SLA) untuk memastikan perbaikan perangkat tuntas dalam waktu maksimal 48 jam kerja bagi klien enterprise.",
      content: "Sebagai bukti komitmen terhadap kepuasan pelanggan korporat dan retail, PT. Rahmat meresmikan pembukaan cabang service center baru di Surabaya, Bandung, Medan, Semarang, dan Makassar, lengkap dengan teknisi tersertifikasi prinsipal.",
      thumbnail_path: "",
      status: "published",
      author_id: "user-admin-default",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ],
  Orders: [
    {
      id: "ORD-2026-001",
      user_id: "user-admin-default",
      customer_name: "PT. Mega Solusi Nusantara",
      customer_email: "procurement@megasolusi.co.id",
      customer_phone: "+6281298765432",
      service_type: "Pengadaan Skala Korporat (B2B)",
      unit_count: 15,
      project_address: "Sudirman Central Business District, Jakarta Selatan",
      total_amount: 7500000,
      payment_status: "dikonfirmasi",
      notes: "Pengadaan Smart Commercial Display Samsung 65 inch untuk 15 ruang rapat",
      created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
      updated_at: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: "ORD-2026-002",
      user_id: "user-admin-default",
      customer_name: "CV. Prima Digital Kreasi",
      customer_email: "admin@primadigital.id",
      customer_phone: "+6287712345678",
      service_type: "Integrasi Smart Office & IoT",
      unit_count: 4,
      project_address: "Kawasan Industri MM2100, Cikarang Barat",
      total_amount: 2500000,
      payment_status: "menunggu_konfirmasi",
      notes: "Sistem otomasi pendingin sentral dan audio-visual conference room",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ],
};

async function getLocalDB(): Promise<Record<string, Record<string, unknown>[]>> {
  try {
    const data = await fs.readFile(LOCAL_DB_FILE, "utf-8");
    const parsed = JSON.parse(data);
    if (!parsed.Orders) {
      parsed.Orders = INITIAL_LOCAL_DATA.Orders;
      await fs.writeFile(LOCAL_DB_FILE, JSON.stringify(parsed, null, 2));
    }
    return parsed;
  } catch {
    await fs.mkdir(path.dirname(LOCAL_DB_FILE), { recursive: true });
    await fs.writeFile(LOCAL_DB_FILE, JSON.stringify(INITIAL_LOCAL_DATA, null, 2));
    return INITIAL_LOCAL_DATA as unknown as Record<string, Record<string, unknown>[]>;
  }
}

async function saveLocalDB(data: Record<string, Record<string, unknown>[]>) {
  await fs.mkdir(path.dirname(LOCAL_DB_FILE), { recursive: true });
  await fs.writeFile(LOCAL_DB_FILE, JSON.stringify(data, null, 2));
}

/**
 * Panggil Google Apps Script Web App
 */
async function callAppsScript<T>(payload: Record<string, unknown>): Promise<DBResponse<T>> {
  if (!APPS_SCRIPT_URL) {
    return handleLocalAction<T>(payload);
  }

  try {
    const res = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        secretToken: APPS_SCRIPT_SECRET,
      }),
      cache: "no-store",
    });

    if (!res.ok) {
      const errText = await res.text();
      return { success: false, error: `Apps Script HTTP Error ${res.status}: ${errText}` };
    }

    const json = await res.json();
    return json;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Gagal menghubungi Apps Script";
    // Fallback otomatis ke data lokal jika koneksi ke Google gagal
    console.warn("Apps Script unreachable, falling back to local storage:", msg);
    return handleLocalAction<T>(payload);
  }
}

/**
 * Emulator database lokal (berjalan mulus saat offline atau sebelum Apps Script di-deploy)
 */
async function handleLocalAction<T>(payload: Record<string, unknown>): Promise<DBResponse<T>> {
  const db = await getLocalDB();
  const table = payload.table as string;
  const action = payload.action as string;
  const data = (payload.data || {}) as Record<string, unknown>;
  const filter = (payload.filter || {}) as Record<string, unknown>;
  const id = payload.id as string;

  if (!db[table]) {
    db[table] = [];
  }

  const rows = db[table];

  switch (action) {
    case "find": {
      let filtered = rows;
      if (Object.keys(filter).length > 0) {
        filtered = rows.filter((r) =>
          Object.entries(filter).every(([k, v]) => String(r[k]) === String(v))
        );
      }
      return { success: true, data: filtered as unknown as T };
    }

    case "findById": {
      const found = rows.find((r) => String(r.id) === String(id));
      return { success: true, data: (found || null) as unknown as T };
    }

    case "insert": {
      const newRecord = {
        id: (data.id as string) || `rec-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        created_at: (data.created_at as string) || new Date().toISOString(),
        updated_at: (data.updated_at as string) || new Date().toISOString(),
        ...data,
      };
      rows.push(newRecord);
      await saveLocalDB(db);
      return { success: true, data: newRecord as unknown as T };
    }

    case "update": {
      const idx = rows.findIndex((r) => String(r.id) === String(id));
      if (idx === -1) {
        return { success: false, error: `Record with id ${id} not found` };
      }
      rows[idx] = {
        ...rows[idx],
        ...data,
        id, // ID tidak boleh tertimpa
        updated_at: new Date().toISOString(),
      };
      await saveLocalDB(db);
      return { success: true, message: "Record updated", id } as unknown as DBResponse<T>;
    }

    case "delete": {
      const initLen = rows.length;
      db[table] = rows.filter((r) => String(r.id) !== String(id));
      if (db[table].length === initLen) {
        return { success: false, error: `Record with id ${id} not found` };
      }
      await saveLocalDB(db);
      return { success: true, message: "Record deleted", id } as unknown as DBResponse<T>;
    }

    default:
      return { success: false, error: `Unknown action: ${action}` };
  }
}

/**
 * API Database Publik yang dipanggil oleh Server Next.js
 */
export const db = {
  find: <T>(table: string, filter?: Record<string, unknown>) =>
    callAppsScript<T[]>({ action: "find", table, filter }),

  findById: <T>(table: string, id: string) =>
    callAppsScript<T>({ action: "findById", table, id }),

  insert: <T>(table: string, data: Record<string, unknown>) =>
    callAppsScript<T>({ action: "insert", table, data }),

  update: (table: string, id: string, data: Record<string, unknown>) =>
    callAppsScript<{ id: string }>({ action: "update", table, id, data }),

  delete: (table: string, id: string) =>
    callAppsScript<{ id: string }>({ action: "delete", table, id }),
};
