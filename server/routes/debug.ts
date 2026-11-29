import { Hono } from 'hono';
import { sql } from '../lib/db';
import { getGallery } from '../lib/gallery';

const app = new Hono();

// GET /api/debug — endpoint diagnostik
app.get('/', async (c) => {
    try {
        const rows = await sql`
            SELECT code, link
            FROM settings
            WHERE code IN ('GDRIVE_LINK', 'SCRIPT_GALLERY')
        `;

        let url = '';
        for (const row of rows) {
            if (row.code === 'SCRIPT_GALLERY') {
                url = row.link as string;
            }
        }

        let fetchResult = null;
        let fetchError = null;
        let finalData = null;

        if (url) {
            try {
                const response = await fetch(url);
                fetchResult = {
                    status: response.status,
                    statusText: response.statusText,
                    headers: Object.fromEntries(response.headers.entries()),
                };

                const text = await response.text();
                try {
                    finalData = JSON.parse(text);
                } catch {
                    finalData = text;
                }
            } catch (error) {
                fetchError = error instanceof Error ? error.message : 'Unknown error';
            }
        }

        const galleryOutput = await getGallery();

        return c.json({
            settings: rows,
            url,
            fetchResult,
            fetchError,
            finalData,
            galleryOutput
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        return c.json({ error: message }, 500);
    }
});

export default app;
