import { config } from 'dotenv';
config({ path: '.env.local' });
config({ path: '.env' });
import { sql } from './src/lib/db';

async function check() {
    const rows = await sql`SELECT code, link FROM settings WHERE code = 'GDRIVE_GALLERY'`;
    console.log(rows);
    
    // Also try fetching if there is a URL
    if (rows.length > 0 && rows[0].link) {
        console.log("Fetching URL:", rows[0].link);
        const res = await fetch(rows[0].link);
        const data = await res.text();
        console.log("Response status:", res.status);
        console.log("Response body:", data.substring(0, 200) + "...");
    }
}
check().catch(console.error);
