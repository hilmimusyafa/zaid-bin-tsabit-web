import bcrypt from 'bcryptjs';

// Klien sql minimal yang dibutuhkan seedDatabase (tagged-template Neon).
export type SqlClient = (
    strings: TemplateStringsArray,
    ...values: unknown[]
) => Promise<Array<Record<string, unknown>>>;

export interface SeedResult {
    userCreated: boolean;
    username?: string;
}

/**
 * Menyiapkan database saat pertama kali deploy: membuat tabel, settings
 * default, dan akun admin default bila belum ada. Idempotent — aman
 * dijalankan berulang (dipakai oleh `pnpm db:seed` dan saat server start).
 */
export async function seedDatabase(sql: SqlClient): Promise<SeedResult> {
    console.log('🔄 Memulai seeding database...');

    // 1. Skema & Default Data Table settings
    await sql`
        CREATE TABLE IF NOT EXISTS settings (
            code VARCHAR(100) PRIMARY KEY,
            link TEXT
        )
    `;

    await sql`
        INSERT INTO settings (code, link)
        VALUES
            ('GDRIVE_LINK', ''),
            ('LINK_BROSUR', ''),
            ('LINK_PENDAFTARAN', ''),
            ('SCRIPT_GALLERY', '')
        ON CONFLICT (code) DO NOTHING
    `;
    console.log('  - Table settings siap.');

    // 2. Skema Table users
    await sql`
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            username VARCHAR(250) UNIQUE NOT NULL,
            hashed_password TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `;
    console.log('  - Table users siap.');

    // 3. Default Admin User (Jika belum ada user sama sekali)
    const existingUsers = await sql`SELECT COUNT(*) as count FROM users`;
    const userCount = parseInt(String(existingUsers[0].count), 10);

    let userCreated = false;
    let username: string | undefined;

    if (userCount === 0) {
        username = process.env.SEEDING_USERNAME || 'admin';
        const password = process.env.SEEDING_PASSWORD || 'password123';
        const hashedPassword = await bcrypt.hash(password, 10);

        await sql`
            INSERT INTO users (username, hashed_password)
            VALUES (${username}, ${hashedPassword})
        `;
        userCreated = true;
        console.log(`  - Akun admin default berhasil dibuat (${username}).`);
    }

    // 4. Skema Table berita
    await sql`
        CREATE TABLE IF NOT EXISTS berita (
            id SERIAL PRIMARY KEY,
            judul TEXT NOT NULL,
            slug TEXT UNIQUE NOT NULL,
            cover_image_link TEXT,
            markdown_content TEXT NOT NULL,
            published_at TIMESTAMP,
            uploaded_by TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `;
    console.log('  - Table berita siap.');

    console.log('✅ Seeding database selesai secara otomatis.');
    return { userCreated, username };
}
