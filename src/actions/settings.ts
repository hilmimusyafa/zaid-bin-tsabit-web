'use server';

import { sql } from '../lib/db';
import { revalidatePath } from 'next/cache';
import { getSession } from '../lib/auth';
import {
    isAppsScriptWebAppUrl,
    isGoogleDriveFolderUrl,
} from '../lib/gallery-url';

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

export interface GaleriSettings {
    gdriveLink: string;
    scriptGallery: string;
}

// GET: Ambil link folder Drive dan URL Apps Script galeri.
export async function getGaleriSettings(): Promise<GaleriSettings> {
    try {
        const rows = await sql`
            SELECT code, link
            FROM settings
            WHERE code IN ('GDRIVE_LINK', 'SCRIPT_GALLERY', 'GDRIVE_GALLERY')
        `;

        let gdriveLink = '';
        let scriptGallery = '';
        let legacyScriptGallery = '';

        for (const row of rows) {
            if (row.code === 'GDRIVE_LINK') gdriveLink = row.link || '';
            if (row.code === 'SCRIPT_GALLERY') scriptGallery = row.link || '';
            if (row.code === 'GDRIVE_GALLERY') legacyScriptGallery = row.link || '';
        }

        return {
            gdriveLink,
            scriptGallery: scriptGallery || legacyScriptGallery,
        };
    } catch (error) {
        console.error('Error fetching galeri settings:', error);
        return { gdriveLink: '', scriptGallery: '' };
    }
}

// SAVE: Simpan setting galeri dari form admin
export async function saveGaleriSettingsAction(formData: FormData) {
    const session = await getSession();
    if (!session) return { error: 'Sesi tidak valid. Silakan login ulang.' };

    const gdriveLink = String(formData.get('GDRIVE_LINK') || '').trim();
    const scriptGallery = String(formData.get('SCRIPT_GALLERY') || '').trim();

    if (!gdriveLink || !scriptGallery) {
        return { error: 'Link folder Google Drive dan link Apps Script harus diisi.' };
    }

    if (!isGoogleDriveFolderUrl(gdriveLink)) {
        return { error: 'Link folder Google Drive tidak valid.' };
    }

    if (!isAppsScriptWebAppUrl(scriptGallery)) {
        return { error: 'Gunakan URL Web app Google Apps Script yang berakhiran /exec.' };
    }

    try {
        await upsertSetting('GDRIVE_LINK', gdriveLink);
        await upsertSetting('SCRIPT_GALLERY', scriptGallery);

        // Hapus nama setting lama setelah berhasil dimigrasikan.
        await sql`DELETE FROM settings WHERE code = 'GDRIVE_GALLERY'`;

        // Revalidate halaman yang menggunakan setting ini
        revalidatePath('/kabar/galeri');
        revalidatePath('/admin/galeri');

        return { success: true };
    } catch (error) {
        console.error('Error saving galeri settings:', error);
        return { error: 'Terjadi kesalahan saat menyimpan pengaturan galeri.' };
    }
}
