import { Router } from 'express';
import { sql } from '../lib/db';
import { getSession } from '../lib/auth';
import type { BeritaItem } from '../../src/types/berita.type';

const router = Router();

function requireSessionMessage(res: import('express').Response): boolean {
    // Pesan sama seperti action yang memanggil getSession()
    res.status(401).json({ error: 'Sesi tidak valid. Silakan login ulang.' });
    return false;
}

// Helper: generate slug dari judul (dari src/actions/berita.ts)
function generateSlug(judul: string): string {
    return judul
        .toLowerCase()
        .trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // strip diacritics
        .replace(/[^a-z0-9\s-]/g, '')    // remove non-alphanumeric
        .replace(/\s+/g, '-')            // spaces to hyphens
        .replace(/-+/g, '-')             // collapse multiple hyphens
        .replace(/^-|-$/g, '');          // trim leading/trailing hyphens
}

// Helper: pastikan slug unik (dari src/actions/berita.ts)
async function ensureUniqueSlug(baseSlug: string, excludeId?: number): Promise<string> {
    let slug = baseSlug;
    let counter = 1;

    while (true) {
        const existing = excludeId
            ? await sql`SELECT id FROM berita WHERE slug = ${slug} AND id != ${excludeId}`
            : await sql`SELECT id FROM berita WHERE slug = ${slug}`;

        if (existing.length === 0) return slug;
        slug = `${baseSlug}-${counter}`;
        counter++;
    }
}

// GET: Semua berita (admin) — ported dari getBeritaAll
router.get('/all', async (req, res) => {
    const session = await getSession(req);
    if (!session) return requireSessionMessage(res);

    try {
        const rows = await sql`
            SELECT id, judul, slug, cover_image_link, markdown_content, published_at, uploaded_by, created_at, updated_at
            FROM berita
            ORDER BY created_at DESC
        `;
        return res.json(rows as unknown as BeritaItem[]);
    } catch (error) {
        console.error('Error fetching berita:', error);
        return res.json([]);
    }
});

// GET: Berita published (publik) dengan limit — ported dari getBeritaPublished
router.get('/published', async (req, res) => {
    const limitParam = Number(req.query.limit);
    const limit = Number.isFinite(limitParam) && limitParam > 0 ? limitParam : 15;

    try {
        const rows = await sql`
            SELECT id, judul, slug, cover_image_link, markdown_content, published_at, uploaded_by, created_at, updated_at
            FROM berita
            WHERE published_at IS NOT NULL
            ORDER BY published_at DESC
            LIMIT ${limit}
        `;
        return res.json(rows as unknown as BeritaItem[]);
    } catch (error) {
        console.error('Error fetching published berita:', error);
        return res.json([]);
    }
});

// GET: Berita by slug (halaman detail) — ported dari getBeritaBySlug
router.get('/:slug', async (req, res) => {
    const slug = req.params.slug;

    try {
        const rows = await sql`
            SELECT id, judul, slug, cover_image_link, markdown_content, published_at, uploaded_by, created_at, updated_at
            FROM berita
            WHERE slug = ${slug} AND published_at IS NOT NULL
        `;
        if (rows.length === 0) return res.json(null);
        return res.json(rows[0] as unknown as BeritaItem);
    } catch (error) {
        console.error('Error fetching berita by slug:', error);
        return res.json(null);
    }
});

// CREATE: Tambah berita baru — ported dari addBerita
router.post('/', async (req, res) => {
    const session = await getSession(req);
    if (!session) return requireSessionMessage(res);

    const judul = typeof req.body?.judul === 'string' ? req.body.judul : '';
    const cover_image_link = (typeof req.body?.cover_image_link === 'string' && req.body.cover_image_link) || null;
    const markdown_content = typeof req.body?.markdown_content === 'string' ? req.body.markdown_content : '';
    const shouldPublish = req.body?.published === true || req.body?.published === 'true';

    if (!judul || !markdown_content) {
        return res.status(400).json({ error: 'Judul dan konten harus diisi.' });
    }

    try {
        const baseSlug = generateSlug(judul);
        const slug = await ensureUniqueSlug(baseSlug);
        const published_at = shouldPublish ? new Date().toISOString() : null;

        await sql`
            INSERT INTO berita (judul, slug, cover_image_link, markdown_content, published_at, uploaded_by)
            VALUES (${judul}, ${slug}, ${cover_image_link}, ${markdown_content}, ${published_at}, ${session.username})
        `;

        return res.json({ success: true });
    } catch (error) {
        console.error('Error adding berita:', error);
        return res.status(500).json({ error: 'Terjadi kesalahan saat menambahkan berita.' });
    }
});

// UPDATE: Edit berita — ported dari editBerita
router.put('/:id', async (req, res) => {
    const session = await getSession(req);
    if (!session) return requireSessionMessage(res);

    const id = parseInt(req.params.id);
    const judul = typeof req.body?.judul === 'string' ? req.body.judul : '';
    const cover_image_link = (typeof req.body?.cover_image_link === 'string' && req.body.cover_image_link) || null;
    const markdown_content = typeof req.body?.markdown_content === 'string' ? req.body.markdown_content : '';
    const shouldPublish = req.body?.published === true || req.body?.published === 'true';

    if (!id || !judul || !markdown_content) {
        return res.status(400).json({ error: 'Judul dan konten harus diisi.' });
    }

    try {
        const baseSlug = generateSlug(judul);
        const slug = await ensureUniqueSlug(baseSlug, id);

        // Ambil data lama untuk cek status published
        const existing = await sql`SELECT published_at FROM berita WHERE id = ${id}`;
        if (existing.length === 0) {
            return res.status(404).json({ error: 'Berita tidak ditemukan.' });
        }

        let published_at = existing[0].published_at;
        if (shouldPublish && !published_at) {
            published_at = new Date().toISOString();
        } else if (!shouldPublish) {
            published_at = null;
        }

        await sql`
            UPDATE berita
            SET judul = ${judul}, slug = ${slug}, cover_image_link = ${cover_image_link},
                markdown_content = ${markdown_content}, published_at = ${published_at}
            WHERE id = ${id}
        `;

        return res.json({ success: true });
    } catch (error) {
        console.error('Error editing berita:', error);
        return res.status(500).json({ error: 'Terjadi kesalahan saat mengedit berita.' });
    }
});

// DELETE: Hapus berita — ported dari deleteBerita
router.delete('/:id', async (req, res) => {
    const session = await getSession(req);
    if (!session) return requireSessionMessage(res);

    const id = parseInt(req.params.id);

    if (!id) {
        return res.status(400).json({ error: 'ID berita tidak valid.' });
    }

    try {
        await sql`DELETE FROM berita WHERE id = ${id}`;
        return res.json({ success: true });
    } catch (error) {
        console.error('Error deleting berita:', error);
        return res.status(500).json({ error: 'Terjadi kesalahan saat menghapus berita.' });
    }
});

export default router;
