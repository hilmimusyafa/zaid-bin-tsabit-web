# Project notes

React + Vite SPA dengan Express API dalam satu repository.

- Frontend: `src/` (React 19, react-router-dom, Tailwind v4). Halaman ada di `src/pages/`, rute didaftarkan di `src/routes.tsx` dan dirender oleh `src/App.tsx`.
- Backend: `server/` (Express + tsx). Semua akses database Neon ada di sini; frontend hanya memanggil `/api/*` melalui `src/lib/api.ts`.
- Sesi admin: cookie httpOnly JWT (`server/lib/auth.ts`); halaman `/admin/*` dilindungi `AdminGuard` di `src/App.tsx` dan endpoint admin memverifikasi sesi di server.
- `pnpm dev` menjalankan API (:3000) dan Vite (:5173, proxy `/api`) sekaligus.
- `pnpm build` menjalankan seeding database (prebuild) lalu membangun `dist/`; `pnpm start` menyajikan `dist/` + API pada satu port.
- Variabel environment wajib: `NEONDB_CONNECTION_STRING`, `JWT_SECRET` (lihat `.env.example`).
