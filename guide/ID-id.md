# 📘 Panduan Deploy — Website TK & Kober Zaid Bin Tsabit

> **Untuk siapa:** admin website yang **bukan orang IT**.
> **Cara pakai:** kerjakan berurutan dari atas ke bawah, centang ✅ tiap langkah selesai.
> Semua yang perlu diketik/disalin sudah ditulis lengkap di dalam blok kode — tinggal salin-tempel.
>
> Kalau macet total → buka **`braincore/CONTEXT.md`** (panduan bertanya ke AI) di folder `braincore/`.

---

## Daftar Isi

0. [Gambaran Besar & Biaya](#0-gambaran-besar--biaya)
1. [Akun yang Perlu Dibuat](#1-akun-yang-perlu-dibuat)
2. [Kode ke GitHub](#2-kode-ke-github)
3. [Database di Neon](#3-database-di-neon)
4. [Deploy Aplikasi di Render (utama)](#4-deploy-aplikasi-di-render-utama)
5. [Login Pertama + Ganti Password](#5-login-pertama--ganti-password)
6. [Domain Sendiri (opsional)](#6-domain-sendiri-opsional)
7. [Alternatif: Netlify / Vercel untuk tampilan](#7-alternatif-netlify--vercel-untuk-tampilan)
8. [Update Website di Masa Depan](#8-update-website-di-masa-depan)
9. [Troubleshooting Cepat](#9-troubleshooting-cepat)
10. [Kebiasaan Keamanan](#10-kebiasaan-keamanan)
- [Lampiran A: Daftar Variabel Environment](#lampiran-a-daftar-variabel-environment)
- [Lampiran B: Istilah](#lampiran-b-istilah)

---

## 0. Gambaran Besar & Biaya

Website ini terdiri dari **2 bagian dalam 1 repo**:

```
Pengunjung Browser
      │
      ▼
┌─────────────────────────────┐
│  1 satuan aplikasi (Render) │
│  • Tampilan website (React) │
│  • API + login (Express)    │
│  • Proxy gambar galeri      │
└──────────┬──────────────────┘
           ▼
┌─────────────────────────────┐
│  Database (Neon Postgres)   │
│  berita • user • settings   │
└─────────────────────────────┘
```

| Layanan | Untuk apa | Paket gratis cukup? |
|---|---|---|
| **GitHub** | menyimpan kode website | ✅ gratis |
| **Neon** (neon.tech) | database (berita, admin, pengaturan) | ✅ gratis |
| **Render** (render.com) | menjalankan website + API | ✅ gratis (tidak dipakai ±15 menit → buka lagi 1–2 menit) / **$7/bulan** kalau ingin selalu cepat |
| **Netlify / Vercel** *(opsional)* | alternatif tampilan yang selalu cepat | ✅ gratis |
| **Domain** *(opsional)* | alamat web sendiri, mis. `zaidbintsabit.sch.id` | ±Rp150–250 ribu/tahun |

> **Rekomendasi biaya nol:** Neon gratis + Render gratis + subdomain gratis dari Render (`nama.onrender.com`). Domain sendiri boleh menyusul kapan saja.

---

## 1. Akun yang Perlu Dibuat

- [ ] **Akun GitHub** — https://github.com/signup (pakai email yang aktif)
- [ ] **Akun Neon** — https://neon.com/signup (pilih "Continue with GitHub" agar sekali login)
- [ ] **Akun Render** — https://dashboard.render.com/register (pilih "Continue with GitHub")
- [ ] *(Opsional)* **Akun Netlify** — https://app.netlify.com/signup atau **Vercel** — https://vercel.com/signup (keduanya juga "Continue with GitHub")

> 💡 Satu akun GitHub menghubungkan semuanya. Simpan password di tempat aman (catatan pribadi / password manager).

---

## 2. Kode ke GitHub

Aplikasi dibaca otomatis dari GitHub. Pilih salah satu:

### Opsi A — Kode sudah ada di GitHub (paling umum)
- [ ] Pastikan repo berisi semua file (`package.json`, `src/`, `server/`, `public/`, dst.).
- [ ] Catat **alamat repo**, contoh: `https://github.com/nama-yayasan/zaid-bin-tsabit-web`.

### Opsi B — Kode masih di komputer, belum di GitHub
Install Git dari https://git-scm.com/downloads, lalu buka Terminal / CMD di folder proyek dan salin-tempel satu per satu (ganti `NAMA-ORG` dengan akun GitHub kamu):

```bash
git init
git add .
git commit -m "Website Zaid Bin Tsabit"
git remote add origin https://github.com/NAMA-ORG/zaid-bin-tsabit-web.git
git push -u origin main
```

> ⚠️ **Penting:** file `.env` **tidak boleh** ikut ke GitHub (sudah diabaikan otomatis oleh `.gitignore`). Password dan kunci diisi langsung di Render — bukan di kode.

---

## 3. Database di Neon

- [ ] Login ke https://neon.com → klik **Create project**
- [ ] Nama project: `zaid-bin-tsabit` · Region: **Singapore** (terdekat dari Indonesia) · klik **Create**
- [ ] Setelah jadi, panel kiri → **Dashboard** → cari kotak **Connection string** → klik ikon salin 📋
- [ ] Tempel di catatan sementara (Notepad). Bentuknya seperti:

```
postgresql://user:password@ep-cool-name-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
```

> 🔒 String ini adalah **kunci pintu database**. Jangan dibagikan ke siapa pun, jangan di-POST ke media sosial.
> Kalau hilang/tersebar: di Neon buka **Project → Reset password** lalu salin ulang connection string.

Selesai — **tabel dan admin default dibuat otomatis** saat aplikasi pertama kali dijalankan (lihat Langkah 4). Tidak perlu bikin tabel manual.

---

## 4. Deploy Aplikasi di Render (utama)

- [ ] Login https://dashboard.render.com → tombol **New +** → **Web Service**
- [ ] **Connect** repo GitHub `zaid-bin-tsabit-web` (izin akun GitHub saat diminta)
- [ ] Isi form:

| Kolom | Isi |
|---|---|
| Name | `zaid-bin-tsabit` (jadi alamat `zaid-bin-tsabit.onrender.com`) |
| Language / Runtime | **Node** |
| Branch | `main` |
| Build Command | `corepack enable && pnpm install && pnpm build` |
| Start Command | `pnpm start` |
| Health Check Path | `/` |

- [ ] Buka bagian **Environment** (masih di form yang sama) → **Add Environment Variable**, tambahkan **semua** baris ini satu per satu:

| Key | Value |
|---|---|
| `NODE_VERSION` | `20` |
| `NODE_ENV` | `production` |
| `NEONDB_CONNECTION_STRING` | *(tempel connection string dari Langkah 3)* |
| `JWT_SECRET` | *(lihat cara membuat di bawah)* |
| `SEEDING_USERNAME` | `admin` |
| `SEEDING_PASSWORD` | `password123` |

**Membuat `JWT_SECRET`** (kunci rahasia login — cukup sekali):
1. Buka https://www.random.org/strings/
2. Isi: `num=1`, `len=64`, pilih `Alphanumeric` → **Get Strings**
3. Salin hasilnya ke Value `JWT_SECRET`.
   Kalau random.org tidak bisa diakses: tulis saja 60+ karakter acak campuran huruf besar-kecil-angka.

- [ ] Klik **Create Web Service** → tunggu build ±3–5 menit (log berjalan sendiri)
- [ ] **Ciri berhasil:** di akhir log muncul `✅ Database siap (admin sudah ada...)` atau `✅ Akun admin default siap: admin`, lalu `Server berjalan di ...`
- [ ] Buka alamat `https://zaid-bin-tsabit.onrender.com` → halaman muncul 🎉

> ✅ Otomatis saat deploy pertama: tabel database, pengaturan default, dan **akun admin** sudah dibuat. Tidak ada langkah database manual.

> 💡 Mode gratis Render "tidur" setelah ±15 menit tidak ada pengunjung. Kunjungan pertama berikutnya menunggu 1–2 menit (tampil "spinning"). Upgrade $7/bulan membuatnya selalu siap.

---

## 5. Login Pertama + Ganti Password

- [ ] Buka website → menu **Berita & Galeri** tidak perlu login; untuk admin buka `https://alamat-website/admin`
- [ ] Anda diarahkan ke halaman **Login Admin**
- [ ] Username: `admin` · Password: `password123`
- [ ] **WAJIB langsung ganti password:**
  1. Masuk ke **Akses Admin** (menu admin, tab terakhir)
  2. Baris `admin` → tombol **Edit**
  3. Isi password baru (min. 6 karakter, mis. gabungan kata + angka) → **Simpan**
- [ ] Simpan password baru di tempat aman. Jangan pakai `password123` selamanya.

> Kalau suatu hari password terlupa: ikuti bagian **"Darurat: reset password admin"** di `braincore/CONTEXT.md`.

---

## 6. Domain Sendiri (opsional)

Contoh: `zaidbintsabit.sch.id` atau `www.zaidbintsabit.or.id`.

- [ ] Beli domain di registrar Indonesia (mis. Niagahoster, Domainesia, Rumahweb) atau internasional (Namecheap, Cloudflare). Bayar per tahun.
- [ ] Di dashboard Render → service **zaid-bin-tsabit** → **Settings** → **Custom Domains** → **Add Custom Domain** → ketik domain kamu
- [ ] Render menampilkan **record DNS yang harus dibuat** (biasanya `CNAME` untuk `www` / subdomain, atau `A` record untuk domain utama). Ikuti persis tampilan di layar Render.
- [ ] Buka panel DNS registrar → **Kelola DNS** → tambahkan record sesuai yang Render minta → simpan
- [ ] Tunggu 5 menit – 24 jam (penyebaran DNS). Render otomatis memasang **HTTPS (SSL) gratis** setelah DNS aktif
- [ ] Selesai — website bisa dibuka lewat domain sendiri dengan gembok 🔒

> 💡 Untuk Netlify/Vercel (Langkah 7), cara domain-nya sama: menu **Domain settings** di dashboard mereka → tambahkan domain → ikuti record DNS yang diminta.

---

## 7. Alternatif: Netlify / Vercel untuk tampilan

> **Kapan pilih ini:** jika ingin tampilan **selalu cepat** tanpa "tidur" (keterbatasan Render gratis).
> **Yang perlu dipahami:** Netlify/Vercel hanya menjalankan **tampilan**. API/login tetap dijalankan di Render (Langkah 4) — Netlify/Vercel meneruskan panggilan `/api` ke sana secara otomatis.

### Persiapan (sekali)
- [ ] Pastikan backend Render sudah jalan (Langkah 4) dan catat alamatnya, mis. `https://zaid-bin-tsabit.onrender.com`

### Opsi Netlify
- [ ] File **`netlify.toml` sudah ada di repo** (mengatur build, folder `dist`, redirect tampilan, dan cache) — tidak perlu dibuat manual. Netlify akan membacanya otomatis.
- [ ] ⚠️ **Jika situs Netlify ini dulunya versi Next.js**: hapus plugin lama lewat **Site configuration → Build & deploy → Plugins** → hapus **@netlify/plugin-nextjs** (plugin ini penyebab error build ".next does not exist").
- [ ] Push repo ke GitHub → login https://app.netlify.com → **Add new site** → **Import an existing project** → pilih repo → **Deploy** (konfigurasi dibaca otomatis dari `netlify.toml`)
- [ ] **Environment variables** (Site configuration → Environment variables): isi `NEONDB_CONNECTION_STRING`, `JWT_SECRET`, `NODE_ENV=production`, `SEEDING_USERNAME`, `SEEDING_PASSWORD` (`NODE_VERSION=20` dan `SECRETS_SCAN_OMIT_KEYS` sudah diatur di `netlify.toml`; semua dibutuhkan saat build)
- [ ] **Clear cache and deploy site** (menu Deploy) agar env terpakai
- [ ] **Sambungkan API** (Site configuration → Redirects → Add redirect):

| Kolom | Isi |
|---|---|
| From | `/api/*` |
| To | `https://NAMA-BACKEND.onrender.com/api/:splat` |
| Status code | `200` (Rewrite) |

> Ganti `NAMA-BACKEND` dengan alamat Render kamu (Langkah 4). Tanpa redirect ini, login/berita/galeri tidak berfungsi.

### Opsi Vercel
- [ ] Buat file `vercel.json` di folder paling atas repo:

```json
{
  "rewrites": [
    { "source": "/api/:path*", "destination": "https://NAMA-BACKEND-KAMU.onrender.com/api/:path*" },
    { "source": "/((?!api/).*)", "destination": "/index.html" }
  ]
}
```

- [ ] Push ke GitHub → login https://vercel.com → **Add New Project** → import repo → **Deploy**
- [ ] **Settings → Environment Variables**: isi variabel yang sama seperti Netlify → **Redeploy**

### Hasil akhir
- Tampilan: Netlify/Vercel (cepat, selalu aktif) · API: Render · Database: Neon
- Login admin & galeri tetap berfungsi karena `/api` diteruskan otomatis
- Domain sendiri (Langkah 6) bisa dipasang di Netlify/Vercel, bukan di Render

> ⚠️ Jangan pasang di dua tempat sekaligus untuk domain yang sama — pilih satu alamat resmi.

---

## 8. Update Website di Masa Depan

**Konten harian (berita, galeri, link) — tanpa sentuh kode:**
- Login admin → menu **Berita**, **Galeri**, **Link** di panel admin.

**Ganti kode/tampilan (butuh yang paham sedikit teknis):**
- [ ] Ubah di komputer → `git add . && git commit -m "deskripsi perubahan" && git push`
- [ ] Render (dan Netlify/Vercel jika dipakai) **otomatis deploy ulang** saat push masuk
- [ ] Cek log di dashboard Render sampai selesai

---

## 9. Troubleshooting Cepat

| Gejala | Kemungkinan penyebab | Solusi |
|---|---|---|
| Buka website → lama muncul / "spinning" | Render gratis tidur | Tunggu 1–2 menit, atau upgrade $7/bulan |
| Login: "Username atau password salah" | Password memang salah / user belum ada | Coba password baru; kalau lupa → darurat reset di `braincore/CONTEXT.md` |
| Halaman admin terus balik ke login | Sesi kedaluwarsa (7 hari) | Login ulang; kalau berulang terus → cek `JWT_SECRET` sama di semua layanan |
| Berita/galeri tidak muncul | Koneksi database | Cek `NEONDB_CONNECTION_STRING` di Render; lihat **Logs** di dashboard Render |
| Foto galeri rusak/beberapa kosong | Folder Google Drive tidak dibagikan | Pastikan folder **Anyone with link – Viewer**; jalankan **Tes Koneksi** di Admin → Galeri |
| Build gagal di Render, log menyebut `NEONDB_CONNECTION_STRING` atau `JWT_SECRET` | Variabel environment belum diisi saat build | Lengkapi Environment (Langkah 4) → **Manual Deploy** |
| Domain baru "not found" / SSL error | DNS belum menyebar | Tunggu sampai 24 jam; cocokkan record dengan yang Render minta |
| Semua error setelah ganti kode | Perubahan kode bermasalah | Lihat log Render; kalau perlu **Rollback** (menu deploy lama) |
| Deploy Netlify gagal: `@netlify/plugin-nextjs` | Situs Netlify dulunya versi Next.js | Hapus plugin di **Site configuration → Plugins**; kalau sulit ditemukan: buat **situs Netlify baru** dari repo (konfigurasi otomatis bersih, ±2 menit) lalu hapus situs lama |
| Deploy Netlify gagal: "Secrets scanning found secrets" | Scanner mendeteksi nilai `SEEDING_USERNAME`/`SEEDING_PASSWORD` (admin/password123) yang memang ditulis publik di panduan & kode sebagai kredensial default | Sudah diperbaiki lewat `SECRETS_SCAN_OMIT_KEYS` di `netlify.toml` — deploy ulang. Kunci rahasia asli (JWT_SECRET, koneksi DB) tetap di-scan |

> Alat cek cepat: buka `https://alamat-website/api/auth/session` → kalau muncul `null` berarti API dan database hidup. Lewat `braincore/CONTEXT.md` ada cara diagnosis lebih dalam.

---

## 10. Kebiasaan Keamanan

- 🔑 Ganti password admin di login pertama (jangan pakai `password123`).
- 🔒 `NEONDB_CONNECTION_STRING` dan `JWT_SECRET` hanya diisi di dashboard layanan (Render/Netlify/Vercel) — **jangan** pernah dikirim via WhatsApp/email/di-POST.
- 🧹 Kalau kunci pernah bocor: reset di Neon (**Reset password**), buat `JWT_SECRET` baru, lalu **Manual Deploy** ulang.
- 👥 Tambah admin baru (jika perlu orang kedua): Admin → Akses Admin → Tambah User. Jangan berikan password akun utama.
- 💾 Database Neon gratis punya batas penyimpanan; foto galeri disimpan di Google Drive, bukan di database — aman.

---

## Lampiran A: Daftar Variabel Environment

| Key | Wajib? | Isi | Dipakai untuk |
|---|---|---|---|
| `NEONDB_CONNECTION_STRING` | ✅ | Connection string dari Neon | Koneksi database |
| `JWT_SECRET` | ✅ | 64 karakter acak (random.org) | Kunci sesi login admin |
| `NODE_VERSION` | ✅ (Render/Netlify) | `20` | Versi Node saat build |
| `NODE_ENV` | ✅ | `production` | Cookie login aman (HTTPS) |
| `SEEDING_USERNAME` | opsional | `admin` | Nama admin pertama (bila DB kosong) |
| `SEEDING_PASSWORD` | opsional | `password123` | Password admin pertama (bila DB kosong) |

> Diisi di: Render → Environment · Netlify → Site settings → Environment variables · Vercel → Settings → Environment Variables. Nilai `SEEDING_*` hanya dipakai bila belum ada user sama sekali.

## Lampiran B: Istilah

| Istilah | Artinya |
|---|---|
| **Repo / Repository** | Folder kode website di GitHub |
| **Deploy** | Proses menayangkan versi terbaru ke internet |
| **Environment variable (env)** | Pengaturan rahasia (kunci/password) yang diisi di dashboard layanan |
| **Connection string** | Alamat + kunci untuk masuk database |
| **JWT** | "Tiket login" yang diberikan server setelah password benar |
| **DNS** | Buku alamat internet yang menghubungkan nama domain ↔ server |
| **SSL / HTTPS** | Gembok 🔒 di alamat web; dipasang otomatis oleh Render/Netlify/Vercel |
| **Cold start** | Layanan gratis "bangun" lagi setelah lama tidak dikunjungi |

---

*Versi panduan: 27 November 2026 · Sesuai struktur repo saat ini (React + Vite + Express + Neon).*
