# BRAINCORE — AI Assistant Context · zaid-bin-tsabit-web

> **What this file is:** a complete fact-sheet about this website, written to be handed to an AI assistant (ChatGPT, Claude, Gemini, etc.) together with the repository link, so the AI can help operate, diagnose, or fix the site.
>
> **How the admin uses it:**
> 1. Open an AI chat (chatgpt.com / claude.ai / gemini.google.com).
> 2. Attach or paste **this whole file**, plus the **GitHub repo link**.
> 3. Describe the problem (see the "How to ask" template at the bottom).
> 4. The AI reads this context and answers in your language.
>
> ⚠️ **Never paste real secrets into an AI chat** — no passwords, no `JWT_SECRET`, no database connection string. Where this file says `<redacted>`, keep it redacted.

---

## 1. Project Fact Sheet

| Fact | Value |
|---|---|
| Website | Public site + admin panel for **TK & Kober Zaid Bin Tsabit Bandung** (an early-childhood Islamic school in Bandung, Indonesia) |
| Language of content | Indonesian |
| Frontend | React 19 + Vite 7 SPA, Tailwind CSS v4 (`@tailwindcss/vite`), react-router-dom v7, DM Sans via @fontsource |
| Backend | **Hono** API (`server/app.ts`) — one codebase, three entries: **Netlify Function** (`netlify/functions/api.mts`, `config.path = '/api/*'`), **Vercel Function** (`api/[[...route]].ts`, runtime nodejs, maxDuration 30), and a **Node server** (`@hono/node-server` via `pnpm start`) for local/Render. The SPA and the API deploy together on Netlify/Vercel |
| Database | **Neon Postgres** via `@neondatabase/serverless` (HTTP driver, tagged-template `sql`) |
| Auth | JWT (HS256, `jose`) in an httpOnly cookie `session`, 7-day expiry; password hashing bcryptjs (cost 10) |
| Node requirement | Node 20 (set `NODE_VERSION=20` on hosts) |
| Package manager | pnpm (via corepack) |
| Live health endpoints | `GET /api/auth/session` (returns `null` when not logged in), `GET /api/debug` (diagnostics, no auth) |

## 2. Architecture

```
Browser ── HTTPS ──► ONE deployment (Netlify primary / Vercel alternative)
                      ├─ dist/ (Vite SPA build) served by the CDN
                      ├─ SPA fallback for deep links (non-file GET)
                      └─ /api/* → Hono app (server/app.ts) as a platform function
                            ├─ JSON API; all DB access lives here
                            └─ /api/gallery/image/:fileId (Drive image proxy, /tmp cache)
                                  │
                                  ▼
                         Neon Postgres (settings, users, berita)
                          + Google Apps Script web app (gallery source)
```

- Frontend never touches the database — it calls `/api/*` via `src/lib/api.ts`.
- Admin pages `/admin/*` are guarded client-side (`AdminGuard` in `src/App.tsx`) AND every admin API endpoint verifies the JWT session server-side.
- Per-page code splitting: each page is a lazy chunk (`src/routes.tsx`).

## 3. Repository Map

```
├─ index.html                SPA shell (lang=id, meta description)
├─ vite.config.ts            react + tailwindcss plugins, /api proxy → :3000 (dev)
├─ server/
│  ├─ app.ts                 createApp(): Hono app with all /api/* routes — shared by every entry
│  ├─ index.ts               Node entry: @hono/node-server + static dist + SPA fallback + startup seeding
│  ├─ env.ts                 loads .env.local then .env (same order as scripts)
│  ├─ lib/
│  │  ├─ db.ts               neon(process.env.NEONDB_CONNECTION_STRING)
│  │  ├─ auth.ts             createSession/getSession/destroySession (jose, cookie 'session')
│  │  ├─ seed.ts             seedDatabase(sql) — tables + default settings + default admin (idempotent)
│  │  ├─ settings.ts         getLinkSettings / getGaleriSettings / saveGaleriSettings
│  │  └─ gallery.ts          getGallery() — Apps Script fetch w/ 5-min memory cache
│  └─ routes/
│     ├─ auth.ts             POST /login  POST /logout  GET /session
│     ├─ berita.ts           news CRUD (slug generation, uniqueness)
│     ├─ users.ts            admin users CRUD (+ /seed, self-delete & last-man-standing guards)
│     ├─ settings.ts         link & gallery settings (GET/POST)
│     ├─ gallery.ts          GET /  ·  POST /validate  ·  GET /image/:fileId (Drive proxy w/ disk cache)
│     └─ debug.ts            GET /api/debug (diagnostics)
├─ src/
│  ├─ main.tsx               entry: fonts, BrowserRouter
│  ├─ App.tsx                layout (Navbar/Footer), routes, AdminGuard, ScrollToTop, document titles
│  ├─ routes.tsx             lazy route table (1 URL = 1 page chunk) + redirectRoutes
│  ├─ lib/api.ts             fetch wrapper — same function names as the old server actions
│  ├─ lib/metadata.ts        per-route <title>/<description>
│  ├─ hooks/useDocumentMeta.ts
│  ├─ components/            navbar, subnavbar, footer, button(+ButtonLink), link wrapper,
│  │                         page-layout (PageHero/PageSection), gradient-banner, feature-card/grid…
│  ├─ pages/                 pages/{home,tentang-kami,program,jelajahi-kami,kabar,admin,auth}
│  ├─ globals.css            Tailwind v4 + custom vars/classes (site-container, internal-page…)
│  └─ scripts/
│     ├─ seedSettings.ts     CLI seed (env validation, exit(1) on missing) — runs via prebuild
│     └─ createUser.ts       CLI: npx tsx src/scripts/createUser.ts <user> <pass>
├─ api/[[...route]].ts        Vercel function entry (@hono/vercel, runtime nodejs, maxDuration 30)
├─ netlify/functions/api.mts  Netlify function entry (@hono/netlify, config.path '/api/*')
├─ netlify.toml · vercel.json platform configs (build, SPA fallback, cache headers)
├─ public/modules/            site images (resized per display context; hero.webp = original)
├─ guide/ID-id.md · EN-us.md  deployment handbook (non-IT admin)
└─ braincore/CONTEXT.md       this file
```

## 4. URLs & API (auth = valid `session` cookie required)

**Frontend (SPA) URLs:** `/` · `/tentang-kami/{yayasan|visi-misi|alumni-sebaran|success-story|tenaga-pengajar|testimoni}` · `/program/{kober|tkit}` · `/jelajahi-kami/{kurikulum|jadwal|ekstrakurikuler|fasilitas}` · `/kabar/berita` · `/kabar/berita/:slug` · `/kabar/galeri` · `/auth/login` · `/admin/{berita|galeri|link|akses}` · redirects: `/tentang-kami→/tentang-kami/yayasan`, `/program→/program/kober`, `/jelajahi-kami→/jelajahi-kami/kurikulum`, `/kabar→/kabar/berita`, `/admin→/admin/link` · 404 for unknown paths.

| Method | API path | Auth | Purpose |
|---|---|---|---|
| POST | `/api/auth/login` | — | body `{username,password}` → sets session cookie |
| POST | `/api/auth/logout` | — | clears cookie |
| GET | `/api/auth/session` | — | session or `null` |
| GET | `/api/berita/published?limit=n` | — | public news list |
| GET | `/api/berita/:slug` | — | one published news (or `null`) |
| GET | `/api/berita/all` | ✅ | all news incl. drafts |
| POST/PUT/DELETE | `/api/berita(/:id)` | ✅ | create/edit/delete (body: judul, markdown_content, cover_image_link, published) |
| GET | `/api/settings/links` | — | `{linkBrosur, linkPendaftaran}` |
| POST | `/api/settings/links` | ✅ | save both links |
| GET | `/api/settings/gallery` | — | `{gdriveLink, scriptGallery}` |
| POST | `/api/settings/gallery` | ✅ | save + invalidate gallery cache |
| GET | `/api/gallery` | — | gallery years/photos from Apps Script (5-min cache) |
| GET | `/api/gallery/image/:fileId` | — | Drive image proxy (disk cache, `immutable` 30d, fallback→Google redirect) |
| POST | `/api/gallery/validate` | ✅ | tests Apps Script ↔ Drive folder match (15s timeout) |
| GET | `/api/users` · `/api/users/count` | ✅ | admin user list/count |
| POST/PUT/DELETE | `/api/users(/:id)` | ✅ | manage admins (no self-delete; last admin protected) |
| POST | `/api/users/seed` | ✅ | seed default admin if zero users |
| GET | `/api/debug` | — | diagnostics: settings rows, Apps Script reachability, gallery output |

All error responses use the shape `{ "error": "..." }` (mutations) or `{ "success": true }`.

## 5. Environment Variables

| Key | Required | Notes |
|---|---|---|
| `NEONDB_CONNECTION_STRING` | ✅ | Neon connection string (`postgresql://…neondb?sslmode=require`). `server/lib/db.ts` throws without it. |
| `JWT_SECRET` | ✅ | ≥32–64 random chars. Missing → falls back to `'super_secret_key'` (dev only — never in production). |
| `SEEDING_USERNAME` / `SEEDING_PASSWORD` | optional | Default admin credentials; code fallback is `admin` / `password123`. Only used when the users table is empty. |
| `NODE_ENV` | production | `secure` cookie flag follows it |
| `NODE_VERSION` | on hosts | `20` |
| `PORT` | optional | default 3000 |

Env loading order everywhere: `.env.local` overrides `.env`.

## 6. Seeding (first deploy)

`seedDatabase(sql)` in `server/lib/seed.ts` — runs **on every `pnpm build`** (prebuild → `src/scripts/seedSettings.ts`, which exits non-zero if `NEONDB_CONNECTION_STRING`/`JWT_SECRET` missing) and **on server startup** (`server/index.ts`, non-fatal on failure). It creates `settings`/`users`/`berita` tables if absent, inserts default settings rows, and inserts the default admin **only when `SELECT COUNT(*) FROM users` is 0**. Idempotent; never overwrites existing data.

## 7. Database Schema (Neon Postgres)

- `settings(code VARCHAR PK, link TEXT)` — rows: `GDRIVE_LINK`, `LINK_BROSUR`, `LINK_PENDAFTARAN`, `SCRIPT_GALLERY`
- `users(id SERIAL PK, username VARCHAR UNIQUE, hashed_password TEXT, created_at TIMESTAMP)`
- `berita(id SERIAL PK, judul TEXT, slug TEXT UNIQUE, cover_image_link TEXT, markdown_content TEXT, published_at TIMESTAMP NULL, uploaded_by TEXT, created_at, updated_at)` — drafts have `published_at = NULL`; slug auto-generated + deduped (`-2`, `-3`…)

Useful Neon SQL Editor queries:

```sql
SELECT id, username, created_at FROM users;
SELECT id, judul, slug, published_at FROM berita ORDER BY created_at DESC;
SELECT code, link FROM settings;
```

## 8. Deployment Topologies

**A. Netlify — frontend + API in ONE deployment (primary):**
Import the repo → Netlify reads `netlify.toml` (build command, publish `dist`, SPA fallback `/* → /index.html 200`, cache headers `/assets/*` 1y + `/modules/*`/`/logo/*` 30d, `NODE_VERSION=20`, `SECRETS_SCAN_OMIT_KEYS`). Env vars required: `NEONDB_CONNECTION_STRING`, `JWT_SECRET`, `NODE_ENV=production`, `SEEDING_*`. `/api/*` is served by `netlify/functions/api.mts` (`@hono/netlify`, `config.path = '/api/*'`).

**B. Vercel — same one-deployment model:**
Import the repo → `vercel.json` (build command, output `dist`, SPA rewrite excluding `/api/`, cache headers) → `/api/*` served by `api/[[...route]].ts` (`@hono/vercel`, `runtime = 'nodejs'`, `maxDuration = 30`). Same env vars.

**C. Single Node server — Render (alternative):**
Web Service → Build: `corepack enable && pnpm install && pnpm build` · Start: `pnpm start` · Health: `/` · Env: see §5. Free tier sleeps after ~15 min idle (~1–2 min cold start). Persistent disk → gallery image cache in `server/.cache/` survives; on Netlify/Vercel the cache uses `/tmp` (per-instance) instead.

⚠️ Netlify gotcha 1: a site that previously deployed the Next.js version has the `@netlify/plugin-nextjs` plugin and `.next` publish dir in UI settings — remove the plugin (Site configuration → Plugins) and let `netlify.toml` override the rest, or builds fail with ".next does not exist". (Or simply create a fresh Netlify site.)

⚠️ Netlify gotcha 2: secrets scanning fails the build with "Secrets scanning found secrets" because the values of `SEEDING_USERNAME`/`SEEDING_PASSWORD` (admin/password123) are intentionally documented in the repo (guides, seed fallback, "admin" appears in UI labels). Fixed via `SECRETS_SCAN_OMIT_KEYS = "SEEDING_PASSWORD,SEEDING_USERNAME"` in `netlify.toml [build.environment]` — the real secrets (`JWT_SECRET`, `NEONDB_CONNECTION_STRING`) are still scanned. If a different secret value ever appears in repo files, extend that list or remove the env var.

⏱ Function timeouts: Netlify Functions default to 10s — `/api/gallery/validate` has a 15s upstream timeout, so on Netlify it may cut at ~10s on some plans (real validate calls finish in 2–5s). Vercel honors `maxDuration = 30`.

⚠️ Netlify gotcha 3: **read-only filesystem + module-load side effects**. The function runs from `/var/task` (read-only). Any `fs.mkdirSync`/write at module load on a repo-relative path crashes the whole function → every `/api/*` returns **502** while the static site looks fine. Actual incident (Nov 2026): the gallery image cache used `server/.cache/` — fixed by resolving a writable dir via a candidate chain (`IMAGE_CACHE_DIR` env → `cwd/server/.cache` → `/tmp/zbt-gallery-images`) in `server/routes/gallery.ts`. Rule: serverless code must only write under `/tmp`.

Related check: env var **scopes** (Builds / Functions / Runtime) — if scoped to Builds only, the function can't read them at runtime. The function entry (`netlify/functions/api.mts`) validates runtime env first and returns the missing keys as a JSON 500 at `/api/auth/session` — visible in the browser, no log access needed. (Netlify gotcha 2's secrets-scan allowlist is separate.)

Vercel `vercel.json` (if using Vercel for the frontend):
```json
{
  "rewrites": [
    { "source": "/api/:path*", "destination": "https://<render-app>.onrender.com/api/:path*" },
    { "source": "/((?!api/).*)", "destination": "/index.html" }
  ]
}
```
Same-origin proxy → session cookies work. Build-time env vars required on the frontend host too (prebuild seed: `NEONDB_CONNECTION_STRING`, `JWT_SECRET`, `NODE_ENV=production`, `SEEDING_*`). Host notes: Netlify/Vercel have **no persistent disk** — the gallery image cache in `server/.cache/` only exists on the Render backend (which is where the proxy points), so this is fine.

## 9. Gallery Subsystem (Google Drive + Apps Script)

- Admin page `/admin/galeri` contains a 5-step wizard + `buildAppsScript()` template that generates `Code.gs` (service `zaid-bin-tsabit-gallery`, version 2.0.0, CacheService 7200s).
- The Apps Script scans a Drive folder (name = 4-digit year folders) and returns `{success, data:[{year,totalPhotos,photos:[{id,name,mimeType,createdAt,imageUrl}]}]}`; `?route=validate` returns a self-identifying payload used by `/api/gallery/validate`.
- Image URLs are served through `/api/gallery/image/:fileId` → backend disk cache (`server/.cache/gallery-images/`, 30-day immutable browser caching, single-flight, max 5 parallel upstream, 3 retries with backoff on 429/5xx, fallback = redirect to `drive.google.com/thumbnail?id=…&sz=w800`). This exists to defeat Google Drive rate limits.
- If gallery is empty: check `settings.SCRIPT_GALLERY` is a `script.google.com/macros/…/exec` URL, check Drive folder shared "Anyone – Viewer", use `GET /api/debug`, re-run the wizard's **Tes Koneksi**.

## 10. Emergency Operations

**Reset the admin password (admin forgot it):** run in Neon **SQL Editor** (this sets it back to `password123` — the hash below was generated with bcrypt cost 10 and verified):

```sql
UPDATE users
SET hashed_password = '$2b$10$2Tm1Rz581lNLKZRXQEb5h.0bmtYUwhUcKkEgJjFd/pknlf5SeGbPG'
WHERE username = 'admin';
```
Then log in with `admin` / `password123` and change the password in **Akses Admin → Edit**.

**Create an additional admin** (choose a path):
- CLI: `npx tsx src/scripts/createUser.ts <username> <password>` (uses `.env`)
- SQL: generate a bcrypt hash for the chosen password, then `INSERT INTO users (username, hashed_password) VALUES ('<name>', '<hash>');`

**Wipe/re-seed everything:** delete the rows/tables from Neon (`DROP TABLE berita, users, settings;`) → next build/start re-creates schema + default settings + default admin (only if users table is empty).

**Stuck deploy:** Render → **Events/Logs**; missing env vars make the prebuild seed exit non-zero with an explicit list. Rollback via an older deploy if a code change broke things.

## 11. Diagnostic Order (when something breaks)

1. `GET /api/auth/session` → `null` = API+DB reachable (auth state only).
2. `GET /api/debug` → settings rows + Apps Script reachability + gallery output.
3. Platform **Logs** — Netlify: Deploys log + Functions log; Render: Logs tab. Look for `Seed`, `Gallery`, `Server error` lines.
4. Neon SQL Editor → run §7 queries (users exist? berita rows? settings filled?).
5. Frontend-only issue? Check the SPA served on deep links (`/admin/berita` returns index.html = server OK).

## 12. Known Characteristics (not bugs)

- SPA (no SSR): first paint is client-side; per-route `<title>`/meta are set via JS (`src/lib/metadata.ts` + `useDocumentMeta`).
- Render free tier sleeps (~1–2 min cold start).
- Admin session expires after 7 days (by design).
- News `slug`s are unique and regenerated from the title on edit.
- Public pages fetch data client-side after mount (brief loading states are normal).
- Gallery images are proxied and cached: disk cache is `server/.cache/gallery-images/` on Node/Render and `/tmp/zbt-gallery-images` on Netlify/Vercel (ephemeral per instance — harmless, the 30-day immutable browser cache does the heavy lifting).

## 13. How to Ask the AI (template)

```
AI, this is the context file of my website (braincore/CONTEXT.md) and the repo link:
<repo URL>

Problem: <what you see, in your own words>
Where: <page URL or admin menu>
Error text: <copy the exact message, or "no visible error">
When: <always / after I changed X / since today>
What I already tried: <steps>

Please tell me the most likely cause and the exact next steps for a non-IT admin.
Answer in: <Bahasa Indonesia / English>
```

Checklist before sending: ✅ this file attached · ✅ repo link · ✅ exact error text · ✅ **no real secrets pasted** (redact as `<redacted>`).

---

*Braincore v2 · 29 November 2026 · Matches repo state: React 19 + Vite 7 + Hono API (Netlify Function / Vercel Function / Node) + Neon, gallery Drive proxy, one-deployment Netlify/Vercel guide in `guide/`.*
