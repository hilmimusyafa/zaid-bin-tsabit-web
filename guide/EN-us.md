# 📘 Deployment Handbook — TK & Kober Zaid Bin Tsabit Website

> **Who this is for:** a website administrator who is **not from an IT background**.
> **How to use:** work top-to-bottom, tick ✅ each step as you finish it.
> Everything you need to type or paste is written out in full inside code blocks — just copy-paste.
>
> Completely stuck → open **`braincore/CONTEXT.md`** (how to ask an AI for help) in the `braincore/` folder.

---

## Table of Contents

0. [Overview & Costs](#0-overview--costs)
1. [Accounts You Need](#1-accounts-you-need)
2. [Code into GitHub](#2-code-into-github)
3. [Database on Neon](#3-database-on-neon)
4. [Deploy to Netlify — frontend + API in one deployment](#4-deploy-to-netlify--frontend--api-in-one-deployment)
5. [First Login + Change Password](#5-first-login--change-password)
6. [Custom Domain (optional)](#6-custom-domain-optional)
7. [Alternative: Vercel — or Render (single server)](#7-alternative-vercel--or-render-single-server)
8. [Updating the Website Later](#8-updating-the-website-later)
9. [Quick Troubleshooting](#9-quick-troubleshooting)
10. [Security Habits](#10-security-habits)
- [Appendix A: Environment Variables](#appendix-a-environment-variables)
- [Appendix B: Glossary](#appendix-b-glossary)

---

## 0. Overview & Costs

The website is **2 parts inside 1 repository**:

```
Visitor's Browser
      │
      ▼
┌─────────────────────────────┐
│  1 application (Render)     │
│  • Website UI (React)       │
│  • API + login (Express)    │
│  • Gallery image proxy      │
└──────────┬──────────────────┘
           ▼
┌─────────────────────────────┐
│  Database (Neon Postgres)   │
│  news • users • settings    │
└─────────────────────────────┘
```

| Service | Used for | Free plan enough? |
|---|---|---|
| **GitHub** | stores the website code | ✅ free |
| **Neon** (neon.tech) | database (news, admin, settings) | ✅ free |
| **Render** (render.com) | runs the website + API | ✅ free (sleeps after ±15 min idle → 1–2 min wake-up) / **$7/mo** to stay always-fast |
| **Netlify / Vercel** *(optional)* | faster always-on frontend alternative | ✅ free |
| **Domain** *(optional)* | your own web address, e.g. `zaidbintsabit.sch.id` | ±$10–15/year |

> **Zero-cost recommendation:** Neon free + Render free + Render's free subdomain (`yourname.onrender.com`). A custom domain can come later anytime.

---

## 1. Accounts You Need

- [ ] **GitHub account** — https://github.com/signup (use an active email)
- [ ] **Neon account** — https://neon.com/signup (choose "Continue with GitHub" for one login)
- [ ] **Netlify account** — https://app.netlify.com/signup (choose "Continue with GitHub")
- [ ] *(Optional — alternative path, Step 7)* **Vercel** — https://vercel.com/signup · **Render** — https://dashboard.render.com/register

> 💡 One GitHub account connects everything. Store passwords somewhere safe (personal notes / a password manager).

---

## 2. Code into GitHub

The application is read automatically from GitHub. Choose one:

### Option A — Code is already on GitHub (most common)
- [ ] Make sure the repo contains all files (`package.json`, `src/`, `server/`, `public/`, etc.).
- [ ] Note the **repo URL**, e.g. `https://github.com/your-org/zaid-bin-tsabit-web`.

### Option B — Code is on a computer, not yet on GitHub
Install Git from https://git-scm.com/downloads, open Terminal / CMD in the project folder and paste one line at a time (replace `YOUR-ORG` with your GitHub username):

```bash
git init
git add .
git commit -m "Zaid Bin Tsabit website"
git remote add origin https://github.com/YOUR-ORG/zaid-bin-tsabit-web.git
git push -u origin main
```

> ⚠️ **Important:** the `.env` file must **never** go to GitHub (it is already ignored by `.gitignore`). Secrets are filled in directly in the service dashboard (Netlify/Render/Vercel) — not in the code.

---

## 3. Database on Neon

- [ ] Log in to https://neon.com → click **Create project**
- [ ] Project name: `zaid-bin-tsabit` · Region: **Singapore** (closest to Indonesia) · click **Create**
- [ ] Once created: left panel → **Dashboard** → find the **Connection string** box → click the copy icon 📋
- [ ] Paste it into temporary notes (Notepad). It looks like:

```
postgresql://user:password@ep-cool-name-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
```

> 🔒 This string is the **key to your database**. Never share it, never post it publicly.
> If it leaks: in Neon open **Project → Reset password**, then copy the connection string again.

Done — **tables and the default admin account are created automatically** the first time the app runs (see Step 4). No manual table setup needed.

---

## 4. Deploy to Netlify — frontend + API in one deployment

Everything (pages, admin login, news, gallery) runs on **one Netlify deployment**.
The API runs as a Netlify Function via `netlify/functions/api.mts` and `netlify.toml`,
which are **already in the repo** — no second service and no manual files.

- [ ] Log in to https://app.netlify.com → **Add new site** → **Import an existing project** → GitHub → pick the repo `zaid-bin-tsabit-web`
- [ ] Netlify reads `netlify.toml` automatically: Build command `corepack enable && pnpm install && pnpm build`, Publish directory `dist`
- [ ] Before the first deploy: **Site configuration → Environment variables** → add all of these rows (important: when saving, make sure each variable's **scope** includes **Builds, Functions, and Runtime** — if it's Builds-only, the API function can't read them):

| Key | Value |
|---|---|
| `NEONDB_CONNECTION_STRING` | *(paste the connection string from Step 3)* |
| `JWT_SECRET` | *(see how to create it below)* |
| `NODE_ENV` | `production` |
| `SEEDING_USERNAME` | `admin` |
| `SEEDING_PASSWORD` | `password123` |

**Creating `JWT_SECRET`** (the secret login key — only once):
1. Open https://www.random.org/strings/
2. Fill in: `num=1`, `len=64`, choose `Alphanumeric` → **Get Strings**
3. Copy the result into the `JWT_SECRET` value.
   If random.org is unavailable: just write 60+ random characters mixing upper/lowercase letters and numbers.

- [ ] **Deploys → Trigger deploy → Clear cache and deploy site** → wait ±2 minutes
- [ ] **Success sign:** the log shows `✅ Seeding database selesai secara otomatis.` (database connected), `✓ built in ...`, and no error lines
- [ ] Open the site address (e.g. `https://zaid-bin-tsabit.netlify.app`) → the page appears 🎉
- [ ] Check the API: open `https://your-site/api/auth/session` → it prints `null` = **frontend + API alive in one deployment** ✅

> ✅ Automatic on first build: database tables, default settings, and the **admin account** are created. No manual database steps.
> ⚠️ If the deploy fails: read the error message. Two known cases already have solutions in the [Quick Troubleshooting table (Step 9)](#9-quick-troubleshooting).

---

## 5. First Login + Change Password

- [ ] Open the website → the **news/gallery** pages need no login; for admin go to `https://your-site-address/admin`
- [ ] You are redirected to the **Login Admin** page
- [ ] Username: `admin` · Password: `password123`
- [ ] **Immediately change the password:**
  1. Go to **Akses Admin** (admin menu, last tab)
  2. Row `admin` → **Edit** button
  3. Enter a new password (min. 6 characters, e.g. words + numbers) → **Simpan**
- [ ] Store the new password safely. Do not keep `password123` forever.

> If you ever forget the password: follow **"Emergency: reset the admin password"** in `braincore/CONTEXT.md`.

---

## 6. Custom Domain (optional)

Example: `zaidbintsabit.sch.id` or `www.zaidbintsabit.or.id`.

- [ ] Buy a domain at a registrar (Niagahoster, Domainesia, Rumahweb, Namecheap, Cloudflare). Paid yearly.
- [ ] In the Netlify dashboard → **Site configuration** → **Domains** → **Add a domain** → type your domain
- [ ] Netlify shows **the exact DNS records to create** (usually a `CNAME` for `www`/subdomains, or `A`-record instructions for the root domain). Follow exactly what Netlify displays.
- [ ] Open your registrar's DNS panel → **Manage DNS** → add the record Netlify asked for → save
- [ ] Wait 5 minutes – 24 hours (DNS propagation). Netlify automatically installs **free HTTPS (SSL)** once DNS is active
- [ ] Done — the website opens on your own domain with the 🔒 padlock

> 💡 For Netlify/Vercel (Step 7) the domain flow is the same: **Domain settings** in their dashboard → add domain → follow the DNS records they show.

---

## 7. Alternative: Vercel — or Render (single server)

> Deploy on Netlify (Step 4) is the main path. The two alternatives below use the **same repo** with no code changes.

### Alternative Vercel — frontend + API in one deployment (like Netlify)

- [ ] The file `vercel.json` and the folder `api/` **are already in the repo** — configuration is automatic.
- [ ] Log in to https://vercel.com → **Add New Project** → import the repo `zaid-bin-tsabit-web` → **Deploy**
- [ ] **Settings → Environment Variables**: set `NEONDB_CONNECTION_STRING`, `JWT_SECRET`, `SEEDING_USERNAME`, `SEEDING_PASSWORD` (`NODE_ENV=production` is automatic on Vercel)
- [ ] **Redeploy** so the env takes effect → open `/api/auth/session` on the Vercel address → it prints `null` ✅

### Alternative Render — one Node server (not serverless)

- [ ] Log in to https://dashboard.render.com → **New +** → **Web Service** → connect the repo
- [ ] Build Command: `corepack enable && pnpm install && pnpm build` · Start Command: `pnpm start` · Health Check Path: `/`
- [ ] **Environment**: `NODE_VERSION=20`, `NODE_ENV=production`, `NEONDB_CONNECTION_STRING`, `JWT_SECRET`, `SEEDING_USERNAME`, `SEEDING_PASSWORD`
- [ ] Create Web Service → wait for the log `Server berjalan di ...`
- [ ] Domain: Settings → Custom Domains
- [ ] Limitation: Render's free tier sleeps after ~15 minutes without visitors (the first visitor waits 1–2 minutes); $7/month keeps it always ready

> ⚠️ Pick **one** platform for the website's official address. Netlify (Step 4) and Vercel give the same result — choose whichever is more comfortable.

---

## 8. Updating the Website Later

**Daily content (news, gallery, links) — without touching code:**
- Admin login → **Berita**, **Galeri**, **Link** menus in the admin panel.

**Changing code/design (needs slight technical comfort):**
- [ ] Edit on the computer → `git add . && git commit -m "describe the change" && git push`
- [ ] Netlify (or the platform you use) **redeploys automatically** on push
- [ ] Watch the log in the Netlify dashboard until it finishes

---

## 9. Quick Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Website takes long to appear / "spinning" | Only the Render alternative path: free service sleeps (on Netlify a cold start takes ~1 second) | Wait 1–2 minutes; for the Render path: upgrade $7/month |
| Login: "Username atau password salah" | Wrong password / user missing | Try your password; if forgotten → emergency reset in `braincore/CONTEXT.md` |
| Admin page keeps bouncing back to login | Session expired (7 days) | Log in again; if it repeats constantly → check `JWT_SECRET` is identical on every service |
| News/gallery empty | Database / API function connection | Check `NEONDB_CONNECTION_STRING` in Environment variables; view **Logs** (function log) in Netlify |
| Gallery photos broken / some missing | Google Drive folder not shared | Set the folder to **Anyone with link – Viewer**; run **Tes Koneksi** in Admin → Galeri |
| Build fails, log mentions `NEONDB_CONNECTION_STRING` or `JWT_SECRET` | Environment variables missing at build time | Complete Environment variables (Step 4) → **Clear cache and deploy** |
| New domain "not found" / SSL error | DNS not propagated yet | Wait up to 24 hours; match the records Netlify asked for |
| Everything broken after a code change | Broken code change | Check the deploy log in the platform dashboard; if needed **Rollback** (an old deploy in Netlify/Render) |
| Netlify deploy fails: `@netlify/plugin-nextjs` | The Netlify site previously deployed the Next.js version | Remove the plugin in **Site configuration → Plugins**; if you can't find it: create a **new Netlify site** from the repo (clean auto-config, ~2 minutes) and delete the old one |
| Netlify deploy fails: "Secrets scanning found secrets" | The scanner detects the `SEEDING_USERNAME`/`SEEDING_PASSWORD` values (admin/password123), which are intentionally public in the guides & code as default credentials | Already fixed via `SECRETS_SCAN_OMIT_KEYS` in `netlify.toml` — redeploy. Real secrets (JWT_SECRET, DB connection) remain scanned |
| `/api/*` → **502** (admin bounces to login, news empty, pages look fine) | Function crash at load — real incident: creating the gallery image-cache folder on the serverless read-only filesystem | Already fixed (cache uses a writable-dir candidate chain incl. `/tmp`). If it's still 502: the function now shows a clear JSON message at `/api/auth/session` — read it; usually an env var/scope |

> Quick health check: open `https://your-site-address/api/auth/session` → if it prints `null`, the API and database are alive. Deeper diagnosis steps are in `braincore/CONTEXT.md`.

---

## 10. Security Habits

- 🔑 Change the admin password at first login (never keep `password123`).
- 🔒 `NEONDB_CONNECTION_STRING` and `JWT_SECRET` are filled only in service dashboards (Render/Netlify/Vercel) — **never** send them via WhatsApp/email or post them.
- 🧹 If a key leaks: reset in Neon (**Reset password**), create a new `JWT_SECRET`, then **Manual Deploy** again.
- 👥 Add a second admin if needed: Admin → Akses Admin → Tambah User. Never share the main account's password.
- 💾 Neon's free database tier has storage limits; gallery photos live on Google Drive, not in the database — safe.

---

## Appendix A: Environment Variables

| Key | Required? | Value | Used for |
|---|---|---|---|
| `NEONDB_CONNECTION_STRING` | ✅ | Connection string from Neon | Database connection |
| `JWT_SECRET` | ✅ | 64 random characters (random.org) | Admin session signing |
| `NODE_VERSION` | ✅ (set via `netlify.toml`) | `20` | Node version during build |
| `NODE_ENV` | ✅ | `production` | Secure login cookie (HTTPS) |
| `SEEDING_USERNAME` | optional | `admin` | First admin's name (only if DB is empty) |
| `SEEDING_PASSWORD` | optional | `password123` | First admin's password (only if DB is empty) |

> Filled in at: Render → Environment · Netlify → Site settings → Environment variables · Vercel → Settings → Environment Variables. `SEEDING_*` values are only used when no user exists yet.

## Appendix B: Glossary

| Term | Meaning |
|---|---|
| **Repo / Repository** | The website's code folder on GitHub |
| **Deploy** | Publishing the latest version to the internet |
| **Environment variable (env)** | Secret settings (keys/passwords) filled in a service dashboard |
| **Connection string** | Address + key to enter the database |
| **JWT** | The "login ticket" the server issues after the password is correct |
| **DNS** | The internet's address book connecting domain names ↔ servers |
| **SSL / HTTPS** | The 🔒 padlock on web addresses; installed automatically by Render/Netlify/Vercel |
| **Cold start** | A free service "waking up" after being idle |

---

*Guide version: 27 November 2026 · Matches the current repo structure (React + Vite + Express + Neon).*
