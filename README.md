
# 📚 Ganesa Mas - Platform Katalog Digital

Platform ini adalah katalog premium untuk distributor dan penerbit buku Ganesa Mas Bali. Dibangun menggunakan **React 19 (Native ESM)** tanpa proses build tradisional (Vite/Webpack), memanfaatkan browser-native imports.

## 🛠️ Fitur Utama
- **Katalog Real-time**: Terkoneksi dengan database Supabase.
- **Panel CMS**: Kelola buku, kategori, dan pesanan secara mandiri.
- **Ganesa AI**: Asisten cerdas berbasis Google Gemini.
- **Checkout WhatsApp**: Integrasi pesanan langsung ke admin.

## 🚀 Panduan Deployment (GitHub & Vercel)

### 1. Persiapan GitHub
1. Buat repositori baru di GitHub.
2. Pastikan file `.gitignore` menyertakan `node_modules`.
3. Push semua file ke branch `main`.

### 2. Koneksi ke Vercel
1. Masuk ke [Vercel Dashboard](https://vercel.com).
2. Pilih **"Add New Project"** dan import repositori GitHub Anda.
3. **PENGATURAN PENTING (Build & Development Settings):**
   - **Framework Preset**: Pilih `Other`.
   - **Build Command**: Biarkan kosong (atau tulis `echo done`).
   - **Output Directory**: Tulis `.` (tanda titik saja).
   - **Install Command**: `npm install`.

### 3. Konfigurasi Environment Variables
Di tab **Settings > Environment Variables** pada Vercel, tambahkan kunci berikut:
- `API_KEY`: Masukkan API Key Google Gemini Anda (untuk Ganesa AI).

## 🗄️ Database Setup (Supabase)
Pastikan Anda memiliki tabel-tabel berikut di database Supabase Anda:
1. `books`: Berisi informasi katalog buku.
2. `categories`: Berisi daftar kategori produk.
3. `orders`: Berisi data transaksi masuk.
4. `order_items`: Berisi detail produk per transaksi.

**Penting:** Aktifkan *Row Level Security* (RLS) di Supabase agar data Anda aman dari manipulasi pihak luar.

## 📄 Lisensi
© 2024 Ganesa Mas Global. All Rights Reserved.
