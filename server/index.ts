import './env';
import path from 'node:path';
import { existsSync } from 'node:fs';
import express from 'express';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import authRoutes from './routes/auth';
import beritaRoutes from './routes/berita';
import settingsRoutes from './routes/settings';
import usersRoutes from './routes/users';
import galleryRoutes from './routes/gallery';
import debugRoutes from './routes/debug';
import { sql } from './lib/db';
import { seedDatabase } from './lib/seed';

const app = express();
app.disable('x-powered-by');

app.use(compression());
app.use(express.json());
app.use(cookieParser());

// API
app.use('/api/auth', authRoutes);
app.use('/api/berita', beritaRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/debug', debugRoutes);

// Endpoint /api yang tidak dikenal
app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'Endpoint tidak ditemukan.' });
});

// Static SPA (hasil `pnpm build`) + fallback untuk deep-link client routing
const distDir = path.join(__dirname, '..', 'dist');
if (existsSync(distDir)) {
    // Vite meng-hash nama file di assets/, jadi aman di-cache permanen
    app.use('/assets', express.static(path.join(distDir, 'assets'), {
        immutable: true,
        maxAge: '1y',
    }));
    // Gambar konten jarang berubah: cache browser 30 hari agar kunjungan
    // berikutnya instan tanpa mengunduh ulang.
    const imageCacheOptions = { immutable: true, maxAge: '30d' };
    app.use('/modules', express.static(path.join(distDir, 'modules'), imageCacheOptions));
    app.use('/logo', express.static(path.join(distDir, 'logo'), imageCacheOptions));
    app.use(express.static(distDir, { index: false, maxAge: '1h' }));

    app.use((req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') return next();
        if (req.path.startsWith('/api')) return next();
        res.setHeader('Cache-Control', 'no-store');
        res.sendFile(path.join(distDir, 'index.html'), (error) => {
            if (error) next(error);
        });
    });
}

app.use((_req, res) => {
    res.status(404).json({ error: 'Not found' });
});

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    // Body JSON tidak valid, dll.
    console.error('Server error:', err);
    if (!res.headersSent) {
        res.status(500).json({ error: 'Terjadi kesalahan pada server.' });
    }
});

const port = Number(process.env.PORT) || 3000;

async function main() {
    // Seed otomatis saat server pertama kali dijalankan (idempotent):
    // tabel, settings default, dan akun admin default dibuat bila belum ada —
    // sehingga deploy pertama langsung siap login tanpa langkah manual.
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

    app.listen(port, () => {
        console.log(`Server berjalan di http://localhost:${port}`);
    });
}

main();
