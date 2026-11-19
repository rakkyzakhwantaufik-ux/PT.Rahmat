# Maintenance Log - PT. Rahmat

Dokumen ini mencatat rencana pengembangan lanjutan, laporan bug, serta riwayat perubahan sistem website.

---

## Backlog Fitur (Rencana Mendatang)
- [ ] **Migrasi Media ke Cloud Storage:** Menghubungkan modul `src/lib/storage.ts` ke Vercel Blob / Cloudinary agar gambar thumbnail berita di Vercel tersimpan permanen.
- [ ] **Notifikasi Otomatis:** Integrasi Resend (Email) atau WhatsApp Gateway resmi untuk formulir konsultasi & penawaran harga.
- [ ] **Custom Domain:** Menghubungkan domain korporat resmi (misalnya `rahmat-elektronik.co.id`).
- [ ] **Sistem Pemesanan / Tiket Service & QRIS:** Dapat diaktifkan kapan saja jika PT. Rahmat siap membuka transaksi online.

---

## Bug Diketahui
*Belum ada bug yang dilaporkan. Seluruh alur kerja dan build produksi berstatus lolos tanpa error.*

---

## Riwayat Perubahan
- **10 November 2026:**
  - Inisiasi proyek website korporat PT. Rahmat (Enterprise Electronics).
  - Penyelesaian **Step 1 - Landing Page**: Hero Section, About Profile 25 Tahun, Layanan Terpadu, Berita Teknologi, Formulir Konsultasi B2B, Google Maps Interaktif, Desain Responsif & Aksesibilitas.
  - Penyelesaian **Step 2 - User Management & Dashboard**: Autentikasi bcrypt + JWT cookie httpOnly, Middleware proteksi server, Dashboard Admin (Ringkasan, Manajemen User, Manajemen Role, CRUD Berita, Ganti Password), serta skrip integrasi database Google Spreadsheet (`code.gs`, `setup.gs`).
  - **Step 3 - Sistem Pemesanan**: Dilewati sesuai arahan pengguna.
  - Persiapan **Step 4 - Deploy ke Vercel**: Dokumentasi panduan rilis dan verifikasi build produksi bersih.

