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
4. [Deploy the App on Render (main path)](#4-deploy-the-app-on-render-main-path)
5. [First Login + Change Password](#5-first-login--change-password)
6. [Custom Domain (optional)](#6-custom-domain-optional)
7. [Alternative: Netlify / Vercel for the frontend](#7-alternative-netlify--vercel-for-the-frontend)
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
- [ ] **Render account** — https://dashboard.render.com/register (choose "Continue with GitHub")
- [ ] *(Optional)* **Netlify** — https://app.netlify.com/signup or **Vercel** — https://vercel.com/signup (both also "Continue with GitHub")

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

> ⚠️ **Important:** the `.env` file must **never** go to GitHub (it is already ignored by `.gitignore`). Secrets are filled in directly at Render — not in the code.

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

## 4. Deploy the App on Render (main path)

- [ ] Log in to https://dashboard.render.com → **New +** → **Web Service**
- [ ] **Connect** the GitHub repo `zaid-bin-tsabit-web` (grant GitHub access when asked)
- [ ] Fill the form:

| Field | Value |
|---|---|
| Name | `zaid-bin-tsabit` (becomes `zaid-bin-tsabit.onrender.com`) |
| Language / Runtime | **Node** |
| Branch | `main` |
| Build Command | `corepack enable && pnpm install && pnpm build` |
| Start Command | `pnpm start` |
| Health Check Path | `/` |

- [ ] Open the **Environment** section (same form) → **Add Environment Variable** — add **all** of these rows one by one:

| Key | Value |
|---|---|
| `NODE_VERSION` | `20` |
| `NODE_ENV` | `production` |
| `NEONDB_CONNECTION_STRING` | *(paste the connection string from Step 3)* |
| `JWT_SECRET` | *(see how to create it below)* |
| `SEEDING_USERNAME` | `admin` |
| `SEEDING_PASSWORD` | `password123` |

**Creating `JWT_SECRET`** (the secret login key — only once):
1. Open https://www.random.org/strings/
2. Fill in: `num=1`, `len=64`, choose `Alphanumeric` → **Get Strings**
3. Copy the result into the `JWT_SECRET` value.
   If random.org is unavailable: just write 60+ random characters mixing upper/lowercase letters and numbers.

- [ ] Click **Create Web Service** → wait ±3–5 minutes for the build (the log runs by itself)
- [ ] **Success sign:** near the end of the log you see `✅ Database ready (admin already exists...)` or `✅ Default admin account ready: admin`, then `Server berjalan di ...`
- [ ] Open `https://zaid-bin-tsabit.onrender.com` → the page appears 🎉

> ✅ Automatic on first deploy: database tables, default settings, and the **admin account** are created. No manual database steps.

> 💡 Render's free plan "sleeps" after ±15 minutes without visitors. The next visit waits 1–2 minutes (you'll see a spinner). The $7/month upgrade keeps it always ready.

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
- [ ] In the Render dashboard → service **zaid-bin-tsabit** → **Settings** → **Custom Domains** → **Add Custom Domain** → type your domain
- [ ] Render shows **the exact DNS records to create** (usually a `CNAME` for `www`/subdomains, or an `A` record for the root domain). Follow exactly what Render displays.
- [ ] Open your registrar's DNS panel → **Manage DNS** → add the record Render asked for → save
- [ ] Wait 5 minutes – 24 hours (DNS propagation). Render automatically installs **free HTTPS (SSL)** once DNS is active
- [ ] Done — the website opens on your own domain with the 🔒 padlock

> 💡 For Netlify/Vercel (Step 7) the domain flow is the same: **Domain settings** in their dashboard → add domain → follow the DNS records they show.

---

## 7. Alternative: Netlify / Vercel for the frontend

> **When to choose this:** if you want the frontend **always fast** with no "sleep" (Render's free-tier limitation).
> **What to understand:** Netlify/Vercel only serve the **frontend**. The API/login still runs on Render (Step 4) — Netlify/Vercel automatically forwards `/api` calls there.

### Preparation (once)
- [ ] Make sure the Render backend is running (Step 4) and note its address, e.g. `https://zaid-bin-tsabit.onrender.com`

### Option Netlify
- [ ] The **`netlify.toml` file is already in the repo** (it configures the build, the `dist` folder, view redirects, and caching) — nothing to create manually. Netlify reads it automatically.
- [ ] ⚠️ **If this Netlify site was previously the Next.js version**: remove the old plugin via **Site configuration → Build & deploy → Plugins** → remove **@netlify/plugin-nextjs** (this plugin is what causes the ".next does not exist" build error).
- [ ] Push the repo to GitHub → log in to https://app.netlify.com → **Add new site** → **Import an existing project** → pick the repo → **Deploy** (configuration is read automatically from `netlify.toml`)
- [ ] **Environment variables** (Site configuration → Environment variables): set `NEONDB_CONNECTION_STRING`, `JWT_SECRET`, `NODE_ENV=production`, `SEEDING_USERNAME`, `SEEDING_PASSWORD` (`NODE_VERSION=20` and `SECRETS_SCAN_OMIT_KEYS` are already set in `netlify.toml`; all are required at build time)
- [ ] **Clear cache and deploy site** (Deploy menu) so the variables take effect
- [ ] **Connect the API** (Site configuration → Redirects → Add redirect):

| Field | Value |
|---|---|
| From | `/api/*` |
| To | `https://YOUR-BACKEND.onrender.com/api/:splat` |
| Status code | `200` (Rewrite) |

> Replace `YOUR-BACKEND` with your Render address (Step 4). Without this redirect, login/news/gallery won't work.

### Option Vercel
- [ ] Create a file `vercel.json` at the top level of the repo:

```json
{
  "rewrites": [
    { "source": "/api/:path*", "destination": "https://YOUR-BACKEND-NAME.onrender.com/api/:path*" },
    { "source": "/((?!api/).*)", "destination": "/index.html" }
  ]
}
```

- [ ] Push to GitHub → log in to https://vercel.com → **Add New Project** → import the repo → **Deploy**
- [ ] **Settings → Environment Variables**: same variables as Netlify → **Redeploy**

### Result
- Frontend: Netlify/Vercel (fast, always on) · API: Render · Database: Neon
- Admin login & gallery keep working because `/api` is forwarded automatically
- The custom domain (Step 6) attaches to Netlify/Vercel instead of Render

> ⚠️ Don't attach the same domain to two platforms — pick one official address.

---

## 8. Updating the Website Later

**Daily content (news, gallery, links) — without touching code:**
- Admin login → **Berita**, **Galeri**, **Link** menus in the admin panel.

**Changing code/design (needs slight technical comfort):**
- [ ] Edit on the computer → `git add . && git commit -m "describe the change" && git push`
- [ ] Render (and Netlify/Vercel if used) **redeploys automatically** on push
- [ ] Watch the log in the Render dashboard until it finishes

---

## 9. Quick Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| Website takes long to appear / "spinning" | Render free tier asleep | Wait 1–2 minutes, or upgrade $7/month |
| Login: "Username atau password salah" | Wrong password / user missing | Try your password; if forgotten → emergency reset in `braincore/CONTEXT.md` |
| Admin page keeps bouncing back to login | Session expired (7 days) | Log in again; if it repeats constantly → check `JWT_SECRET` is identical on every service |
| News/gallery empty | Database connection | Check `NEONDB_CONNECTION_STRING` at Render; view **Logs** in the Render dashboard |
| Gallery photos broken / some missing | Google Drive folder not shared | Set the folder to **Anyone with link – Viewer**; run **Tes Koneksi** in Admin → Galeri |
| Build fails at Render, log mentions `NEONDB_CONNECTION_STRING` or `JWT_SECRET` | Environment variables missing at build time | Complete Environment (Step 4) → **Manual Deploy** |
| New domain "not found" / SSL error | DNS not propagated yet | Wait up to 24 hours; match the records Render asked for |
| Everything broken after a code change | Broken code change | Check Render logs; if needed **Rollback** (old deploy menu) |
| Netlify deploy fails: `@netlify/plugin-nextjs` | The Netlify site previously deployed the Next.js version | Remove the plugin in **Site configuration → Plugins**; if you can't find it: create a **new Netlify site** from the repo (clean auto-config, ~2 minutes) and delete the old one |
| Netlify deploy fails: "Secrets scanning found secrets" | The scanner detects the `SEEDING_USERNAME`/`SEEDING_PASSWORD` values (admin/password123), which are intentionally public in the guides & code as default credentials | Already fixed via `SECRETS_SCAN_OMIT_KEYS` in `netlify.toml` — redeploy. Real secrets (JWT_SECRET, DB connection) remain scanned |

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
| `NODE_VERSION` | ✅ (Render/Netlify) | `20` | Node version during build |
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
