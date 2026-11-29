Website KOBER & TK IT Zaid bin Tsabit Bandung — React + Vite SPA dengan Hono API (frontend + API dalam satu deployment).

## 📚 Dokumentasi

| File | Untuk siapa | Isi |
|---|---|---|
| [`guide/ID-id.md`](guide/ID-id.md) | Admin non-IT (Bahasa Indonesia) | Panduan deploy lengkap: GitHub → Neon → **Netlify (frontend + API satu deployment)** → domain → env vars, plus alternatif Vercel/Render |
| [`guide/EN-us.md`](guide/EN-us.md) | Non-IT admin (English) | Same handbook in English |
| [`braincore/CONTEXT.md`](braincore/CONTEXT.md) | AI assistant | Fact-sheet repo + diagnosa + prosedur darurat — lampirkan file ini ke AI saat butuh bantuan |

## Getting Started

```bash
pnpm install
pnpm dev
```

- Vite (frontend): http://localhost:5173
- Express API: http://localhost:3000 (Vite mem-proxy `/api` ke port ini)

Variabel environment dibaca dari `.env.local` / `.env` (lihat `.env.example`):
`NEONDB_CONNECTION_STRING`, `JWT_SECRET`, serta `SEEDING_USERNAME` / `SEEDING_PASSWORD` untuk akun admin awal.

## Production

```bash
pnpm build   # menjalankan db:seed (prebuild), lalu vite build ke dist/
pnpm start   # satu proses Node: menyajikan dist/ + API
```

## First Deploy (Admin Non-IT)

Tidak ada langkah database manual. Saat `pnpm build` (dan juga saat `pnpm start`):

- tabel `settings`, `users`, dan `berita` dibuat bila belum ada;
- settings default (`GDRIVE_LINK`, `LINK_BROSUR`, `LINK_PENDAFTARAN`, `SCRIPT_GALLERY`) disiapkan;
- **akun admin default dibuat otomatis** jika belum ada user sama sekali, dengan
  kredensial dari `SEEDING_USERNAME` / `SEEDING_PASSWORD` (default: `admin` / `password123`).

Proses ini idempotent: tidak pernah menimpa data atau user yang sudah ada.
Setelah login pertama, ganti password lewat **Admin → Akses Admin → Edit**.

## Database Seeding

Setiap `pnpm build` menjalankan `pnpm db:seed` terlebih dahulu untuk:

- membuat tabel `settings`, `users`, dan `berita` bila belum ada; dan
- memastikan setting `GDRIVE_LINK`, `LINK_BROSUR`, `LINK_PENDAFTARAN`, `SCRIPT_GALLERY` tersedia.

Seed bersifat idempotent dan tidak menimpa nilai yang sudah ada. Menambah user admin baru:

```bash
npx tsx src/scripts/createUser.ts <username> <password>
```
