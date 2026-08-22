import { NextResponse } from 'next/server';
import { sql } from '../../../lib/db';
import { getGallery } from '../../../lib/gallery';

export const dynamic = 'force-dynamic';

export async function GET() {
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
                const res = await fetch(url);
                fetchResult = {
                    status: res.status,
                    statusText: res.statusText,
                    headers: Object.fromEntries(res.headers.entries()),
                };
                
                const text = await res.text();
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

        return NextResponse.json({
            settings: rows,
            url,
            fetchResult,
            fetchError,
            finalData,
            galleryOutput
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
