import { Hono } from 'hono';
import authApp from './routes/auth';
import beritaApp from './routes/berita';
import usersApp from './routes/users';
import settingsApp from './routes/settings';
import galleryApp from './routes/gallery';
import debugApp from './routes/debug';

/**
 * Aplikasi API — platform-agnostic (Hono).
 * Dijalankan di: Netlify Function (netlify/functions/api.ts),
 * Vercel Function, dan Node lokal/Render (server/index.ts).
 *
 * Tanpa basePath: route di-mount eksplisit di /api/* agar entry Node bisa
 * menambahkan static/SPA fallback di luar /api.
 */
export function createApp() {
    const app = new Hono();

    app.route('/api/auth', authApp);
    app.route('/api/berita', beritaApp);
    app.route('/api/users', usersApp);
    app.route('/api/settings', settingsApp);
    app.route('/api/gallery', galleryApp);
    app.route('/api/debug', debugApp);

    // Body JSON tidak valid, error database, dll.
    app.onError((err, c) => {
        console.error('Server error:', err);
        return c.json({ error: 'Terjadi kesalahan pada server.' }, 500);
    });

    // Endpoint /api yang tidak dikenal → JSON 404 (bukan halaman SPA).
    // Di entry Node, fallback SPA ditambahkan SETELAH createApp() sehingga
    // tetap menang untuk path non-/api.
    app.notFound((c) => c.json({ error: 'Endpoint tidak ditemukan.' }, 404));

    return app;
}
