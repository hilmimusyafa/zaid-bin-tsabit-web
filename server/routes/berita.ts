import { Hono } from 'hono';
import { sql } from '../lib/db';
import { getSession } from '../lib/auth';
import type { BeritaItem } from '../../src/types/berita.type';

const app = new Hono();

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
app.get('/all', async (c) => {
    const session = await getSession(c);
    if (!session) return c.json({ error: 'Sesi tidak valid. Silakan login ulang.' }, 401);

    try {
        const rows = await sql`
            SELECT id, judul, slug, cover_image_link, markdown_content, published_at, uploaded_by, created_at, updated_at
            FROM berita
            ORDER BY created_at DESC
        `;
        return c.json(rows as unknown as BeritaItem[]);
    } catch (error) {
        console.error('Error fetching berita:', error);
        return c.json([]);
    }
});

// GET: Berita published (publik) dengan limit — ported dari getBeritaPublished
app.get('/published', async (c) => {
    const limitParam = Number(c.req.query('limit'));
    const limit = Number.isFinite(limitParam) && limitParam > 0 ? limitParam : 15;

    try {
        const rows = await sql`
            SELECT id, judul, slug, cover_image_link, markdown_content, published_at, uploaded_by, created_at, updated_at
            FROM berita
            WHERE published_at IS NOT NULL
            ORDER BY published_at DESC
            LIMIT ${limit}
        `;
        return c.json(rows as unknown as BeritaItem[]);
    } catch (error) {
        console.error('Error fetching published berita:', error);
        return c.json([]);
    }
});

// GET: Berita by slug (halaman detail) — ported dari getBeritaBySlug
app.get('/:slug', async (c) => {
    const slug = c.req.param('slug');

    try {
        const rows = await sql`
            SELECT id, judul, slug, cover_image_link, markdown_content, published_at, uploaded_by, created_at, updated_at
            FROM berita
            WHERE slug = ${slug} AND published_at IS NOT NULL
        `;
        if (rows.length === 0) return c.json(null);
        return c.json(rows[0] as unknown as BeritaItem);
    } catch (error) {
        console.error('Error fetching berita by slug:', error);
        return c.json(null);
    }
});

// CREATE: Tambah berita baru — ported dari addBerita
app.post('/', async (c) => {
    const session = await getSession(c);
    if (!session) return c.json({ error: 'Sesi tidak valid. Silakan login ulang.' }, 401);

    const body = await c.req.json<Record<string, unknown>>().catch(() => ({}) as Record<string, unknown>);
    const judul = typeof body.judul === 'string' ? body.judul : '';
    const cover_image_link = (typeof body.cover_image_link === 'string' && body.cover_image_link) || null;
    const markdown_content = typeof body.markdown_content === 'string' ? body.markdown_content : '';
    const shouldPublish = body.published === true || body.published === 'true';

    if (!judul || !markdown_content) {
        return c.json({ error: 'Judul dan konten harus diisi.' }, 400);
    }

    try {
        const baseSlug = generateSlug(judul);
        const slug = await ensureUniqueSlug(baseSlug);
        const published_at = shouldPublish ? new Date().toISOString() : null;

        await sql`
            INSERT INTO berita (judul, slug, cover_image_link, markdown_content, published_at, uploaded_by)
            VALUES (${judul}, ${slug}, ${cover_image_link}, ${markdown_content}, ${published_at}, ${session.username})
        `;

        return c.json({ success: true });
    } catch (error) {
        console.error('Error adding berita:', error);
        return c.json({ error: 'Terjadi kesalahan saat menambahkan berita.' }, 500);
    }
});

// UPDATE: Edit berita — ported dari editBerita
app.put('/:id', async (c) => {
    const session = await getSession(c);
    if (!session) return c.json({ error: 'Sesi tidak valid. Silakan login ulang.' }, 401);

    const id = parseInt(c.req.param('id'));
    const body = await c.req.json<Record<string, unknown>>().catch(() => ({}) as Record<string, unknown>);
    const judul = typeof body.judul === 'string' ? body.judul : '';
    const cover_image_link = (typeof body.cover_image_link === 'string' && body.cover_image_link) || null;
    const markdown_content = typeof body.markdown_content === 'string' ? body.markdown_content : '';
    const shouldPublish = body.published === true || body.published === 'true';

    if (!id || !judul || !markdown_content) {
        return c.json({ error: 'Judul dan konten harus diisi.' }, 400);
    }

    try {
        const baseSlug = generateSlug(judul);
        const slug = await ensureUniqueSlug(baseSlug, id);

        // Ambil data lama untuk cek status published
        const existing = await sql`SELECT published_at FROM berita WHERE id = ${id}`;
        if (existing.length === 0) {
            return c.json({ error: 'Berita tidak ditemukan.' }, 404);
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

        return c.json({ success: true });
    } catch (error) {
        console.error('Error editing berita:', error);
        return c.json({ error: 'Terjadi kesalahan saat mengedit berita.' }, 500);
    }
});

// DELETE: Hapus berita — ported dari deleteBerita
app.delete('/:id', async (c) => {
    const session = await getSession(c);
    if (!session) return c.json({ error: 'Sesi tidak valid. Silakan login ulang.' }, 401);

    const id = parseInt(c.req.param('id'));

    if (!id) {
        return c.json({ error: 'ID berita tidak valid.' }, 400);
    }

    try {
        await sql`DELETE FROM berita WHERE id = ${id}`;
        return c.json({ success: true });
    } catch (error) {
        console.error('Error deleting berita:', error);
        return c.json({ error: 'Terjadi kesalahan saat menghapus berita.' }, 500);
    }
});

export default app;
