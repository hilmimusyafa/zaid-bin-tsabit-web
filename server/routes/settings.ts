import { Hono } from 'hono';
import { getSession } from '../lib/auth';
import { sql } from '../lib/db';
import { getLinkSettings, getGaleriSettings, saveGaleriSettings } from '../lib/settings';
import { invalidateGalleryCache } from '../lib/gallery';
import {
    isAppsScriptWebAppUrl,
    isGoogleDriveFolderUrl,
} from '../../src/lib/gallery-url';

const app = new Hono();

// GET /api/settings/links — ported dari getLinkSettings
app.get('/links', async (c) => {
    return c.json(await getLinkSettings());
});

// SAVE /api/settings/links — ported dari saveLinkSettingsAction
app.post('/links', async (c) => {
    const session = await getSession(c);
    if (!session) return c.json({ error: 'Sesi tidak valid. Silakan login ulang.' }, 401);

    const body = await c.req.json<Record<string, unknown>>().catch(() => ({}) as Record<string, unknown>);
    const linkBrosur = typeof body.LINK_BROSUR === 'string' ? body.LINK_BROSUR : '';
    const linkPendaftaran = typeof body.LINK_PENDAFTARAN === 'string' ? body.LINK_PENDAFTARAN : '';

    if (!linkBrosur || !linkPendaftaran) {
        return c.json({ error: 'Link Brosur dan Link Pendaftaran harus diisi.' }, 400);
    }

    try {
        const upsertSetting = async (code: string, link: string) => {
            await sql`
                INSERT INTO settings (code, link)
                VALUES (${code}, ${link})
                ON CONFLICT (code) DO UPDATE SET link = ${link}
            `;
        };
        await upsertSetting('LINK_BROSUR', linkBrosur);
        await upsertSetting('LINK_PENDAFTARAN', linkPendaftaran);

        return c.json({ success: true });
    } catch (error) {
        console.error('Error saving link settings:', error);
        return c.json({ error: 'Terjadi kesalahan saat menyimpan pengaturan link.' }, 500);
    }
});

// GET /api/settings/gallery — ported dari getGaleriSettings
app.get('/gallery', async (c) => {
    return c.json(await getGaleriSettings());
});

// SAVE /api/settings/gallery — ported dari saveGaleriSettingsAction
app.post('/gallery', async (c) => {
    const session = await getSession(c);
    if (!session) return c.json({ error: 'Sesi tidak valid. Silakan login ulang.' }, 401);

    const body = await c.req.json<Record<string, unknown>>().catch(() => ({}) as Record<string, unknown>);
    const gdriveLink = String(body.GDRIVE_LINK || '').trim();
    const scriptGallery = String(body.SCRIPT_GALLERY || '').trim();

    if (!gdriveLink || !scriptGallery) {
        return c.json({ error: 'Link folder Google Drive dan link Apps Script harus diisi.' }, 400);
    }

    if (!isGoogleDriveFolderUrl(gdriveLink)) {
        return c.json({ error: 'Link folder Google Drive tidak valid.' }, 400);
    }

    if (!isAppsScriptWebAppUrl(scriptGallery)) {
        return c.json({ error: 'Gunakan URL Web app Google Apps Script yang berakhiran /exec.' }, 400);
    }

    try {
        await saveGaleriSettings(gdriveLink, scriptGallery);
        // Galeri mengambil SCRIPT_GALLERY terbaru; cache 5 menit tidak boleh
        // menyimpan URL lama.
        invalidateGalleryCache();
        return c.json({ success: true });
    } catch (error) {
        console.error('Error saving galeri settings:', error);
        return c.json({ error: 'Terjadi kesalahan saat menyimpan pengaturan galeri.' }, 500);
    }
});

export default app;
