import { sql } from './db';

export interface GaleriSettings {
    gdriveLink: string;
    scriptGallery: string;
}

export interface LinkSettings {
    linkBrosur: string;
    linkPendaftaran: string;
}

// GET: Ambil semua link settings (LINK_BROSUR dan LINK_PENDAFTARAN)
// Ported from src/actions/settings.ts getLinkSettings
export async function getLinkSettings(): Promise<LinkSettings> {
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

// GET: Ambil link folder Drive dan URL Apps Script galeri.
// Ported from src/actions/settings.ts getGaleriSettings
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

// SAVE: Simpan setting galeri dari form admin.
// Ported from src/actions/settings.ts saveGaleriSettingsAction (validasi di route)
export async function saveGaleriSettings(gdriveLink: string, scriptGallery: string) {
    await upsertSetting('GDRIVE_LINK', gdriveLink);
    await upsertSetting('SCRIPT_GALLERY', scriptGallery);

    // Hapus nama setting lama setelah berhasil dimigrasikan.
    await sql`DELETE FROM settings WHERE code = 'GDRIVE_GALLERY'`;
}
