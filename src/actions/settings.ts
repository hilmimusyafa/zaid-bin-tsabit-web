'use server';

import { sql } from '../lib/db';
import { revalidatePath } from 'next/cache';
import { getSession } from '../lib/auth';

// GET: Ambil nilai setting berdasarkan code
export async function getSettingByCode(code: string): Promise<string | null> {
    try {
        const rows = await sql`SELECT link FROM settings WHERE code = ${code}`;
        if (rows.length === 0) return null;
        return rows[0].link as string;
    } catch (error) {
        console.error(`Error fetching setting ${code}:`, error);
        return null;
    }
}

// GET: Ambil semua link settings (LINK_BROSUR dan LINK_PENDAFTARAN)
export async function getLinkSettings(): Promise<{ linkBrosur: string; linkPendaftaran: string }> {
    try {
        const rows = await sql`SELECT code, link FROM settings WHERE code IN ('LINK_BROSUR', 'LINK_PENDAFTARAN')`;
        
        let linkBrosur = '';
        let linkPendaftaran = '';
        
        for (const row of rows) {
            if (row.code === 'LINK_BROSUR') linkBrosur = row.link || '';
            if (row.code === 'LINK_PENDAFTARAN') linkPendaftaran = row.link || '';
        }
        
        return { linkBrosur, linkPendaftaran };
    } catch (error) {
        console.error('Error fetching link settings:', error);
        return { linkBrosur: '', linkPendaftaran: '' };
    }
}

// UPSERT: Simpan setting (insert atau update)
async function upsertSetting(code: string, link: string) {
    await sql`
        INSERT INTO settings (code, link)
        VALUES (${code}, ${link})
        ON CONFLICT (code) DO UPDATE SET link = ${link}
    `;
}

// SAVE: Simpan link settings dari form admin
export async function saveLinkSettingsAction(formData: FormData) {
    const session = await getSession();
    if (!session) return { error: 'Sesi tidak valid. Silakan login ulang.' };

    const linkBrosur = formData.get('LINK_BROSUR') as string;
    const linkPendaftaran = formData.get('LINK_PENDAFTARAN') as string;

    if (!linkBrosur || !linkPendaftaran) {
        return { error: 'Link Brosur dan Link Pendaftaran harus diisi.' };
    }

    try {
        await upsertSetting('LINK_BROSUR', linkBrosur);
        await upsertSetting('LINK_PENDAFTARAN', linkPendaftaran);

        // Revalidate semua halaman yang menggunakan link ini
        revalidatePath('/');
        revalidatePath('/admin/link');

        return { success: true };
    } catch (error) {
        console.error('Error saving link settings:', error);
        return { error: 'Terjadi kesalahan saat menyimpan pengaturan link.' };
    }
}

// GET: Ambil setting galeri (GDRIVE_GALLERY)
export async function getGaleriSettings(): Promise<string> {
    try {
        const rows = await sql`SELECT link FROM settings WHERE code = 'GDRIVE_GALLERY'`;
        if (rows.length === 0) return '';
        return rows[0].link as string;
    } catch (error) {
        console.error('Error fetching galeri settings:', error);
        return '';
    }
}

// SAVE: Simpan setting galeri dari form admin
export async function saveGaleriSettingsAction(formData: FormData) {
    const session = await getSession();
    if (!session) return { error: 'Sesi tidak valid. Silakan login ulang.' };

    const gdriveGallery = formData.get('GDRIVE_GALLERY') as string;

    if (!gdriveGallery) {
        return { error: 'Link Google Drive Gallery harus diisi.' };
    }

    try {
        await upsertSetting('GDRIVE_GALLERY', gdriveGallery);

        // Revalidate halaman yang menggunakan setting ini
        revalidatePath('/kabar/galeri');
        revalidatePath('/admin/galeri');

        return { success: true };
    } catch (error) {
        console.error('Error saving galeri settings:', error);
        return { error: 'Terjadi kesalahan saat menyimpan pengaturan galeri.' };
    }
}

