# Panduan Setup Database Google Spreadsheet
**PT. Rahmat Electronics Indonesia**

Dokumen ini menjelaskan langkah mudah menghubungkan website dengan **Google Spreadsheet** sebagai database menggunakan **Google Apps Script**.

---

## Mengapa Menggunakan Arsitektur Ini?
Alur koneksi data:
```
Browser Pengguna -> Server Next.js -> Apps Script Web App -> Google Spreadsheet
```
> **Catatan Keamanan:** Browser **tidak pernah** mengakses Apps Script secara langsung. Hanya server Next.js yang memanggilnya menggunakan **Secret Token** rahasia. Dengan cara ini, Google Spreadsheet Anda aman dan tidak bisa diintip atau dimanipulasi dari luar.

---

## Langkah 1: Buat Google Spreadsheet Baru
1. Buka [Google Sheets](https://sheets.new) di browser Anda.
2. Beri nama spreadsheet, contohnya: **`Database PT Rahmat`**.

---

## Langkah 2: Buka Apps Script Editor
1. Di menu atas spreadsheet, klik **Ekstensi (Extensions)** > **Apps Script**.
2. Beri nama proyek Apps Script di kiri atas, misalnya: **`PT Rahmat Backend API`**.

---

## Langkah 3: Pasang Kode `setup.gs` dan `code.gs`
1. Di panel kiri Apps Script (bagian *Files / File*):
   - Klik file `Code.gs` bawaan, hapus semua isinya, lalu salin dan tempelkan seluruh isi file [`code.gs`](../code.gs) dari root proyek ini.
2. Tambahkan file kedua:
   - Klik tombol **+** di samping *Files* > pilih **Script**.
   - Beri nama: **`setup`**.
   - Salin dan tempelkan seluruh isi file [`setup.gs`](../setup.gs) ke file tersebut.
3. Klik tombol **Simpan (ikon disket)** atau tekan `Ctrl + S`.

---

## Langkah 4: Jalankan Inisiasi Tabel (`initTables`)
1. Di toolbar atas editor Apps Script, pilih fungsi **`initTables`** dari dropdown pilihan fungsi.
2. Klik tombol **Jalankan (Run)**.
3. Saat pertama kali dijalankan, Google akan meminta izin akses (*Authorization Required*):
   - Klik **Tinjau Izin (Review permissions)**.
   - Pilih akun Google Anda.
   - Klik **Lanjutan (Advanced)** > klik **Buka PT Rahmat Backend API (tidak aman) / Go to ... (unsafe)**.
   - Klik **Izinkan (Allow)**.
4. Tunggu beberapa detik hingga proses selesai. Kembali ke tab spreadsheet Anda: sheet **Roles**, **Users**, **News**, dan **Orders** (Pemesanan &amp; QRIS) akan otomatis terbuat beserta data awal!

> **PENTING TENTANG AKUN ADMIN AWAL:**  
> Inisiasi otomatis membuat akun admin default:
> - **Email:** `admin@gmail.com`
> - **Password:** `123456`  
> *Sangat disarankan untuk mengubah password admin ini segera melalui Dashboard Admin sebelum website dipublikasikan ke publik.*

---

## Langkah 5: Set Kunci Rahasia (*Script Properties*)
1. Di editor Apps Script, klik ikon gerigi **Setelan Proyek (Project Settings)** di bilah kiri.
2. Gulir ke bawah ke bagian **Properti Skrip (Script Properties)**.
3. Klik **Tambahkan properti skrip (Add script property)**:
   - **Properti:** `SECRET_TOKEN`
   - **Nilai:** Buat token acak aman (misalnya: `rahmat_secure_token_2026_xyz`)
4. Klik **Simpan properti skrip**.

---

## Langkah 6: Deploy sebagai Web App
1. Di kanan atas editor Apps Script, klik tombol biru **Terapkan (Deploy)** > **Penerapan baru (New deployment)**.
2. Klik ikon gerigi di sebelah kiri (*Pilih jenis / Select type*) > pilih **Aplikasi web (Web app)**.
3. Isi kolom sebagai berikut:
   - **Deskripsi:** `Produksi v1`
   - **Jalankan sebagai (Execute as):** **Saya (email Anda / Me)**
   - **Yang memiliki akses (Who has access):** **Siapa saja (Anyone)**
4. Klik **Terapkan (Deploy)**.
5. Salin **URL Aplikasi Web (Web App URL)** yang berakhiran `/exec`.

---

## Langkah 7: Masukkan ke `.env.local` Proyek
Buka file `.env.local` di proyek ini dan isi kedua variabel:
```env
APPS_SCRIPT_URL=https://script.google.com/macros/s/DEPLOYMENT_ID_ANDA/exec
APPS_SCRIPT_SECRET=rahmat_secure_token_2026_xyz
```

> **Catatan Pengembangan:** Jika variabel `APPS_SCRIPT_URL` belum diisi, sistem Next.js di proyek ini secara pintar memiliki **mode data lokal simulasi (Local Mock)** sehingga Anda tetap bisa langsung login dengan `admin@gmail.com` / `123456` dan mencoba dashboard tanpa terhalang!

