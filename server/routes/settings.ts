import { Router } from 'express';
import { getSession } from '../lib/auth';
import { sql } from '../lib/db';
import { getLinkSettings, getGaleriSettings, saveGaleriSettings } from '../lib/settings';
import { invalidateGalleryCache } from '../lib/gallery';
import {
    isAppsScriptWebAppUrl,
    isGoogleDriveFolderUrl,
} from '../../src/lib/gallery-url';

const router = Router();

function requireSessionMessage(res: import('express').Response): boolean {
    res.status(401).json({ error: 'Sesi tidak valid. Silakan login ulang.' });
    return false;
}

// GET /api/settings/links — ported dari getLinkSettings
router.get('/links', async (_req, res) => {
    return res.json(await getLinkSettings());
});

// SAVE /api/settings/links — ported dari saveLinkSettingsAction
router.post('/links', async (req, res) => {
    const session = await getSession(req);
    if (!session) return requireSessionMessage(res);

    const linkBrosur = typeof req.body?.LINK_BROSUR === 'string' ? req.body.LINK_BROSUR : '';
    const linkPendaftaran = typeof req.body?.LINK_PENDAFTARAN === 'string' ? req.body.LINK_PENDAFTARAN : '';

    if (!linkBrosur || !linkPendaftaran) {
        return res.status(400).json({ error: 'Link Brosur dan Link Pendaftaran harus diisi.' });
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

        return res.json({ success: true });
    } catch (error) {
        console.error('Error saving link settings:', error);
        return res.status(500).json({ error: 'Terjadi kesalahan saat menyimpan pengaturan link.' });
    }
});

// GET /api/settings/gallery — ported dari getGaleriSettings
router.get('/gallery', async (_req, res) => {
    return res.json(await getGaleriSettings());
});

// SAVE /api/settings/gallery — ported dari saveGaleriSettingsAction
router.post('/gallery', async (req, res) => {
    const session = await getSession(req);
    if (!session) return requireSessionMessage(res);

    const gdriveLink = String(req.body?.GDRIVE_LINK || '').trim();
    const scriptGallery = String(req.body?.SCRIPT_GALLERY || '').trim();

    if (!gdriveLink || !scriptGallery) {
        return res.status(400).json({ error: 'Link folder Google Drive dan link Apps Script harus diisi.' });
    }

    if (!isGoogleDriveFolderUrl(gdriveLink)) {
        return res.status(400).json({ error: 'Link folder Google Drive tidak valid.' });
    }

    if (!isAppsScriptWebAppUrl(scriptGallery)) {
        return res.status(400).json({ error: 'Gunakan URL Web app Google Apps Script yang berakhiran /exec.' });
    }

    try {
        await saveGaleriSettings(gdriveLink, scriptGallery);
        // Galeri mengambil SCRIPT_GALLERY terbaru; cache 5 menit tidak boleh
        // menyimpan URL lama (setara Next yang me-revalidate /kabar/galeri).
        invalidateGalleryCache();
        return res.json({ success: true });
    } catch (error) {
        console.error('Error saving galeri settings:', error);
        return res.status(500).json({ error: 'Terjadi kesalahan saat menyimpan pengaturan galeri.' });
    }
});

export default router;
