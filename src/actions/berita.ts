'use server';

import { sql } from '../lib/db';
import { revalidatePath } from 'next/cache';
import { getSession } from '../lib/auth';
import type { BeritaItem } from '../types/berita.type';

// Helper: generate slug dari judul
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

// Helper: pastikan slug unik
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

// GET: Semua berita (admin)
export async function getBeritaAll(): Promise<BeritaItem[]> {
    try {
        const rows = await sql`
            SELECT id, judul, slug, cover_image_link, markdown_content, published_at, uploaded_by, created_at, updated_at
            FROM berita
            ORDER BY created_at DESC
        `;
        return rows as unknown as BeritaItem[];
    } catch (error) {
        console.error('Error fetching berita:', error);
        return [];
    }
}

// GET: Berita published (publik) dengan limit
export async function getBeritaPublished(limit: number = 15): Promise<BeritaItem[]> {
    try {
        const rows = await sql`
            SELECT id, judul, slug, cover_image_link, markdown_content, published_at, uploaded_by, created_at, updated_at
            FROM berita
            WHERE published_at IS NOT NULL
            ORDER BY published_at DESC
            LIMIT ${limit}
        `;
        return rows as unknown as BeritaItem[];
    } catch (error) {
        console.error('Error fetching published berita:', error);
        return [];
    }
}

// GET: Berita by slug (halaman detail)
export async function getBeritaBySlug(slug: string): Promise<BeritaItem | null> {
    try {
        const rows = await sql`
            SELECT id, judul, slug, cover_image_link, markdown_content, published_at, uploaded_by, created_at, updated_at
            FROM berita
            WHERE slug = ${slug} AND published_at IS NOT NULL
        `;
        if (rows.length === 0) return null;
        return rows[0] as unknown as BeritaItem;
    } catch (error) {
        console.error('Error fetching berita by slug:', error);
        return null;
    }
}

// CREATE: Tambah berita baru
export async function addBerita(formData: FormData) {
    const session = await getSession();
    if (!session) return { error: 'Sesi tidak valid. Silakan login ulang.' };

    const judul = formData.get('judul') as string;
    const cover_image_link = (formData.get('cover_image_link') as string) || null;
    const markdown_content = formData.get('markdown_content') as string;
    const shouldPublish = formData.get('published') === 'true';

    if (!judul || !markdown_content) {
        return { error: 'Judul dan konten harus diisi.' };
    }

    try {
        const baseSlug = generateSlug(judul);
        const slug = await ensureUniqueSlug(baseSlug);
        const published_at = shouldPublish ? new Date().toISOString() : null;

        await sql`
            INSERT INTO berita (judul, slug, cover_image_link, markdown_content, published_at, uploaded_by)
            VALUES (${judul}, ${slug}, ${cover_image_link}, ${markdown_content}, ${published_at}, ${session.username})
        `;

        revalidatePath('/admin/berita');
        revalidatePath('/kabar/berita');
        revalidatePath('/');
        return { success: true };
    } catch (error) {
        console.error('Error adding berita:', error);
        return { error: 'Terjadi kesalahan saat menambahkan berita.' };
    }
}

// UPDATE: Edit berita
export async function editBerita(formData: FormData) {
    const session = await getSession();
    if (!session) return { error: 'Sesi tidak valid. Silakan login ulang.' };

    const id = parseInt(formData.get('beritaId') as string);
    const judul = formData.get('judul') as string;
    const cover_image_link = (formData.get('cover_image_link') as string) || null;
    const markdown_content = formData.get('markdown_content') as string;
    const shouldPublish = formData.get('published') === 'true';

    if (!id || !judul || !markdown_content) {
        return { error: 'Judul dan konten harus diisi.' };
    }

    try {
        const baseSlug = generateSlug(judul);
        const slug = await ensureUniqueSlug(baseSlug, id);

        // Ambil data lama untuk cek status published
        const existing = await sql`SELECT published_at FROM berita WHERE id = ${id}`;
        if (existing.length === 0) {
            return { error: 'Berita tidak ditemukan.' };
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

        revalidatePath('/admin/berita');
        revalidatePath('/kabar/berita');
        revalidatePath('/');
        return { success: true };
    } catch (error) {
        console.error('Error editing berita:', error);
        return { error: 'Terjadi kesalahan saat mengedit berita.' };
    }
}

// DELETE: Hapus berita
export async function deleteBerita(formData: FormData) {
    const session = await getSession();
    if (!session) return { error: 'Sesi tidak valid. Silakan login ulang.' };

    const id = parseInt(formData.get('beritaId') as string);

    if (!id) {
        return { error: 'ID berita tidak valid.' };
    }

    try {
        await sql`DELETE FROM berita WHERE id = ${id}`;

        revalidatePath('/admin/berita');
        revalidatePath('/kabar/berita');
        revalidatePath('/');
        return { success: true };
    } catch (error) {
        console.error('Error deleting berita:', error);
        return { error: 'Terjadi kesalahan saat menghapus berita.' };
    }
}
