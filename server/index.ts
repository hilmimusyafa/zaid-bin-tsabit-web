import './env';
import path from 'node:path';
import { existsSync, readFileSync } from 'node:fs';
import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { createApp } from './app';
import { sql } from './lib/db';
import { seedDatabase } from './lib/seed';

// Entry Node (dipakai `pnpm dev`, `pnpm start`, dan deploy satu-server
// seperti Render). Untuk Netlify/Vercel, API berjalan sebagai serverless
// function — lihat netlify/functions/api.ts.

const app = createApp();

// Static (hasil `pnpm build`) + SPA fallback untuk deep-link client routing.
// Tidak ada di serverless — platform menyajikan dist/ lewat CDN-nya.
const distDir = path.join(process.cwd(), 'dist');
if (existsSync(distDir)) {
    // Cache headers per jenis asset
    const cacheRules: Array<[string, string]> = [
        ['/assets/*', 'public, max-age=31536000, immutable'], // Vite meng-hash nama file
        ['/modules/*', 'public, max-age=2592000, immutable'],
        ['/logo/*', 'public, max-age=2592000, immutable'],
    ];
    for (const [prefix, value] of cacheRules) {
        app.use(prefix, async (c, next) => {
            await next();
            c.res.headers.set('Cache-Control', value);
        });
    }

    app.use('*', serveStatic({ root: './dist' }));

    // Endpoint /api yang tidak dikenal → JSON 404 (bukan halaman SPA)
    app.all('/api/*', (c) => c.json({ error: 'Endpoint tidak ditemukan.' }, 404));

    // SPA fallback: semua path tanpa file fisik dilayani index.html
    const indexHtml = readFileSync(path.join(distDir, 'index.html'), 'utf8');
    app.get('*', (c) => c.html(indexHtml));
}

const port = Number(process.env.PORT) || 3000;

async function main() {
    // Seed otomatis saat server pertama kali dijalankan (idempotent):
    // tabel, settings default, dan akun admin default dibuat bila belum ada.
    try {
        const result = await seedDatabase(sql);
        if (result.userCreated) {
            console.log(`✅ Akun admin default siap: ${result.username} (password dari SEEDING_PASSWORD)`);
        } else {
            console.log('✅ Database siap (admin sudah ada, tidak ada perubahan).');
        }
    } catch (error) {
        console.error('⚠️  Gagal seeding database saat startup:', error);
    }

    serve({ fetch: app.fetch, port }, (info) => {
        console.log(`Server berjalan di http://localhost:${info.port}`);
    });
}

main();
