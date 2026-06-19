import { NextResponse } from 'next/server';
import { sql } from '../../../lib/db';
import { getGallery } from '../../../lib/gallery';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const rows = await sql`SELECT code, link FROM settings WHERE code = 'GDRIVE_GALLERY'`;
        
        let url = '';
        if (rows.length > 0) {
            url = rows[0].link as string;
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
                } catch (e) {
                    finalData = text;
                }
            } catch (err: any) {
                fetchError = err.message;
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
    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
