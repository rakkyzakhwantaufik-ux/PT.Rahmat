# Progres Proyek - PT. Rahmat

Terakhir diperbarui: 11 November 2026  
Posisi saat ini: **STEP 3 - Sistem Pemesanan & Pembayaran QRIS (Selesai)**

## Data Kontak & Lokasi Terbaru:
- **Alamat Fasilitas & Kantor:**
  `Kawasan Industri Delta Silicon 2, Jl. Pinang Blok F 17 No. 2, Cicau, Kec. Cikarang Pusat, Kabupaten Bekasi, Jawa Barat 17531`
- **Nomor Telepon & WhatsApp Resmi:**
  `+62 877-3282-4169` (Direct WA: `https://wa.me/6287732824169`)
- **Tautan Google Maps Resmi:**
  `https://maps.app.goo.gl/q9QRd7eUWu28LrTx8`
- **Koordinat Peta:**
  `-6.3602242, 107.1449634` (Telah terpasang pada embed iframe interaktif di website)

## Checklist Keseluruhan Proyek
- [x] Inisiasi (data usaha & desain terkumpul)
- [x] STEP 1 - Landing page
  - [x] Hero (Headline, subjudul, CTA ganda, badges garansi, showroom showcase, stats)
  - [x] Pintasan Navigasi Cepat Tepat di Bawah Home (`src/components/SubHomeNav.tsx`)
  - [x] Mitra Brand Global Resmi (Samsung, LG, Sony, Panasonic, Daikin, Philips, Bosch, Honeywell)
  - [x] About (Profil 25 tahun, visi & misi, nilai keunggulan, certified lab badge)
  - [x] Service (4 kartu layanan spesialis dengan checklist keunggulan)
  - [x] Tabel Penjelasan Matriks Layanan & Garansi (Komparasi spesifikasi, garansi, respon SLA, dan backup unit)
  - [x] Portofolio Proyek & Klien Korporat (Filter kategori, nama klien, tahun, dan metrik pencapaian)
  - [x] Berita/Post (Sinkronisasi otomatis dengan database live)
  - [x] FAQ (Tanya Jawab) (Akordion interaktif seputar garansi, tender B2B, dan SLA)
  - [x] Contact + Google Maps (Info kontak Delta Silicon Cikarang & WA baru dengan forward instan)
  - [x] Navbar Ringkas & Rapi (Hanya 4 menu esensial: *Home*, *Tentang Kami*, *Layanan*, *Kontak*)
  - [x] Floating WhatsApp Quick Contact (Langsung mengarah ke `+62 877-3282-4169`)
  - [x] Scroll to Top Button (Tombol kembali ke atas halaman)
  - [x] Animasi Loading Layar Masuk Web (Preloader)
  - [x] Halaman Not Found 404 Kustom
- [x] STEP 2 - User management & dashboard
  - [x] Apps Script (`code.gs`, `setup.gs`) + inisiasi tabel idempoten
  - [x] Login & register (Bcrypt hash di server, JWT cookie httpOnly, proteksi email duplikat)
  - [x] Pengamanan Portal Masuk Karyawan (Kredensial hint banner dan default form value disembunyikan/dikosongkan demi keamanan)
  - [x] Role admin & user (Middleware server-side)
  - [x] Dashboard (Ringkasan overview, Manajemen User, Manajemen Role, CRUD Berita, Profil Keamanan & Ganti Password)
  - [x] Upload media lokal (`public/uploads/news/` diabstraksikan di `src/lib/storage.ts`)
- [x] STEP 3 - Sistem Pemesanan & Pembayaran QRIS
  - [x] Inisiasi Tabel `Orders` di `setup.gs` & `src/lib/sheets.ts`
  - [x] Kode QRIS resmi standar Bank Indonesia/ASPI (`public/images/qris-pt-rahmat.svg`)
  - [x] Katalog Item Perangkat & Transparansi Harga Unit (`src/components/ProductCatalogSection.tsx` di `#catalog`)
  - [x] Form Pemesanan Item & Booking Survei dengan Pilihan Produk & Qty Real-Time (`src/app/order/page.tsx`)
  - [x] Halaman Pembayaran QRIS & Forward WhatsApp otomatis (`src/app/order/[id]/pay/page.tsx`)
  - [x] Halaman Tiket "Pesanan Anda" bagi Klien (`src/app/my-orders/page.tsx`)
  - [x] Dashboard Admin: Manajemen Pesanan, Verifikasi Status & Filter (`src/app/dashboard/orders/page.tsx`)
  - [x] Navigasi Bersih: Menu Pemesanan & QRIS serta Tab Katalog diposisikan di Tab Pintasan di bawah Home (`SubHomeNav`)
- [x] STEP 4 - Deploy & maintenance
  - [x] Verifikasi QA rilis & build produksi (Exit code 0, 20+ routes)
  - [x] Panduan deploy ke Vercel di `documentation/SETUP.md`
- [x] FASE 5 - Pembaruan Alamat & Nomor Kontak Baru Berhasil Diintegrasikan ke Seluruh Bagian Web
- [x] FASE 6 - Penerbitan Web Online ke GitHub Pages (Cabang `main` dan cabang khusus `gh-pages` terbit dengan `index.html`, katalog harga transparan, dan sistem pemesanan QRIS aktif)
