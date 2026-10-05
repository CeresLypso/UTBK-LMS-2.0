# 🎓 SNBT Juara - Platform Belajar UTBK SNBT Modern

Platform web persiapan ujian **SNBT UTBK (Seleksi Nasional Berdasarkan Tes)** modern, interaktif, dan komprehensif yang dirancang untuk membantu siswa menembus PTN (Perguruan Tinggi Negeri) impian di Indonesia.

Dibangun dengan **Next.js 14 (App Router)**, **Supabase Backend**, **KaTeX Math Rendering**, dan **AI Instinct (Socratic AI Tutor)**.

---

## 🌟 Fitur Utama Platform

1. **🏛️ Dashboard Kampus Impian (Top PTN)**
   - Galeri visual universitas top Indonesia (UI, ITB, UGM, UNAIR, ITS, IPB, UNDIP, UNPAD, UB, UNS).
   - Target Score Tracker & Peluang Lolos otomatis berdasarkan passing grade jurusan pilihan.
   - Live Countdown hitung mundur pelaksanaan UTBK SNBT.
   - Study Streak counter untuk menjaga konsistensi belajar harian.

2. **📖 Modul Pembelajaran Lengkap 7 Subtes Resmi SNBT**
   - **TPS (Tes Potensi Skolastik)**:
     - Penalaran Umum (PU)
     - Pemahaman Bacaan dan Menulis (PBM)
     - Pengetahuan dan Pemahaman Umum (PPU)
     - Pengetahuan Kuantitatif (PK) - didukung render formula matematika KaTeX
   - **Literasi & Penalaran**:
     - Literasi dalam Bahasa Indonesia (LBI)
     - Literasi dalam Bahasa Inggris (LBE)
     - Penalaran Matematika (PM) - didukung pemodelan kontekstual & KaTeX
   - Fitur baca interaktif, cheatsheet trik UTBK, dan kuis pemahaman konsep instan.

3. **📝 Bank Soal HOTS Interaktif**
   - Koleksi soal berstandar BPPP SNPMB dengan filter subtes & tingkat kesulitan (Mudah, Sedang, HOTS).
   - Mode Latihan real-time dengan selebrasi konfeti untuk jawaban benar dan evaluasi memotivasi.
   - Pembahasan langkah demi langkah (*step-by-step*) lengkap dengan notasi rumus KaTeX.
   - Tombol cepat **"Tanya AI Instinct"** langsung di setiap nomor soal.

4. **⏱️ Simulasi Try Out UTBK Realistis (CBT Engine)**
   - Ruang ujian berwaktu persis standar resmi SNBT dengan timer ketat per subtes.
   - Grid nomor soal dengan status: **Hijau (Sudah Dijawab)**, **Kuning (Ragu-Ragu)**, **Abu-Abu (Belum Dijawab)**.
   - Autosave ke `localStorage` (jawaban tidak hilang jika browser tidak sengaja tertutup).
   - Penilaian model **IRT (Item Response Theory)** dengan skala skor 200–1000.
   - **Interactive Radar Chart**: Analisis kekuatan dan kelemahan subtes dibanding rata-rata nasional.
   - Review lembar jawaban lengkap dengan kunci dan pembahasan.

5. **🧠 AI Instinct Study Assistant (Socratic Tutor)**
   - Terintegrasi langsung dengan **Google Gemini API** (dengan intelligent fallback offline).
   - **4 Mode Bimbingan Nalar**:
     - 💡 **Clue Nalar**: Memberikan petunjuk logika bertahap tanpa membocorkan huruf jawaban.
     - ⚡ **Trik Cepat**: Memberikan konsep jalan pintas rumus matematika & trik eliminasi pilihan.
     - 🔍 **Bedah Bacaan**: Membedah teks literasi panjang (ide pokok, alur argumen, jebakan distractor).
     - 🎯 **Konsultasi PTN**: Tips strategi mencapai target skor kampus tujuan.
   - Floating widget di pojok kanan bawah + Halaman AI Studio mandiri di `/ai-instinct`.

---

## 🚀 Panduan Upload ke GitHub

Folder proyek ini sudah dilengkapi file `.gitignore` standar yang menyaring folder berat (`node_modules`, `.next`, `.env`).

### Opsi 1: Menggunakan Git Command (Paling Cepat & Bersih)
Buka terminal / CMD di folder ini, lalu jalankan:

```bash
git init
git add .
git commit -m "feat: initial commit snbt-platform"
git branch -M main
git remote add origin https://github.com/USERNAME_ANDA/NAMA_REPO.git
git push -u origin main
```

### Opsi 2: Drag & Drop via GitHub Web
1. Buat repository baru di [github.com](https://github.com/new).
2. Di halaman repository baru, pilih link **"uploading an existing file"**.
3. Buka folder proyek ini di File Explorer.
4. **Pilih semua file dan folder KECUALI folder `node_modules` dan `.next`** (jika ada).
5. Drag & drop ke browser GitHub, lalu klik **Commit changes**.

### Opsi 3: Menggunakan GitHub Desktop
1. Buka aplikasi **GitHub Desktop**.
2. Klik menu **File** -> **Add Local Repository**.
3. Pilih folder proyek ini: `C:\Users\Rahman\.gemini\antigravity\scratch\snbt-platform`.
4. Klik **Publish Repository** ke akun GitHub Anda.

---

## 🌐 Panduan Deploy ke Vercel

1. Buka [Vercel](https://vercel.com/) dan login dengan akun GitHub Anda.
2. Klik **Add New...** -> **Project**.
3. Pilih repository `snbt-platform` yang sudah Anda upload ke GitHub.
4. Pada bagian **Environment Variables**, tambahkan (opsional untuk live Supabase & Gemini):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `GEMINI_API_KEY`
5. Klik **Deploy**! Website Anda akan aktif dalam ~1 menit.

---

## 💻 Menjalankan di Lokal (Development Mode)

```bash
# Install dependensi (jika belum)
npm install

# Jalankan server development
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

---

© 2026 Platform Belajar SNBT UTBK. Dibuat untuk kesuksesan siswa pejuang PTN Indonesia.
