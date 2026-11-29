# Project notes

React + Vite SPA dengan Hono API dalam satu repository — frontend + API
berjalan dalam **satu deployment** (Netlify function / Vercel function /
server Node).

- Frontend: `src/` (React 19, react-router-dom, Tailwind v4). Halaman ada di `src/pages/`, rute didaftarkan di `src/routes.tsx` dan dirender oleh `src/App.tsx`.
- Backend: `server/` (Hono). `server/app.ts` mendefinisikan semua route `/api/*` (logika dipakai bersama); entry: `netlify/functions/api.mts` (Netlify), `api/[[...route]].ts` (Vercel), `server/index.ts` (Node lokal/Render via `@hono/node-server`). Semua akses database Neon ada di server; frontend hanya memanggil `/api/*` melalui `src/lib/api.ts`.
- Sesi admin: cookie httpOnly JWT (`server/lib/auth.ts`); halaman `/admin/*` dilindungi `AdminGuard` di `src/App.tsx` dan endpoint admin memverifikasi sesi di server.
- `pnpm dev` menjalankan API (:3000) dan Vite (:5173, proxy `/api`) sekaligus.
- `pnpm build` menjalankan seeding database (prebuild) lalu membangun `dist/`; `pnpm start` menyajikan `dist/` + API pada satu port (entry Node).
- Deploy utama: **Netlify** satu deployment — konfigurasi di `netlify.toml` (frontend + API function). Alternatif: Vercel (`vercel.json` + `api/`) dan Render (server Node). Panduan lengkap: `guide/ID-id.md` / `guide/EN-us.md`.
- Cache gambar galeri: `server/.cache/` di Node/Render, `/tmp/zbt-gallery-images` di serverless.
- Variabel environment wajib: `NEONDB_CONNECTION_STRING`, `JWT_SECRET` (lihat `.env.example`).
