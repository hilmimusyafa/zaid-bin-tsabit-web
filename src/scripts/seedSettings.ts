import { neon } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';
import { config } from 'dotenv';

config({ path: '.env.local' });
config({ path: '.env' });

const connectionString = process.env.NEONDB_CONNECTION_STRING;
const jwtSecret = process.env.JWT_SECRET;

const missingEnvs: string[] = [];
if (!connectionString) missingEnvs.push('NEONDB_CONNECTION_STRING');
if (!jwtSecret) missingEnvs.push('JWT_SECRET');

if (missingEnvs.length > 0) {
    console.error(
        `❌ BUILD & DEPLOYMENT GAGAL: Variable environment berikut wajib diisi sebelum deploy:\n   - ${missingEnvs.join('\n   - ')}\n`
    );
    process.exit(1);
}

const sql = neon(connectionString!);

async function seedDatabase() {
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
    const userCount = parseInt(existingUsers[0].count, 10);

    if (userCount === 0) {
        const username = process.env.SEEDING_USERNAME || 'admin';
        const password = process.env.SEEDING_PASSWORD || 'admin123';
        const hashedPassword = await bcrypt.hash(password, 10);

        await sql`
            INSERT INTO users (username, hashed_password)
            VALUES (${username}, ${hashedPassword})
        `;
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
}

seedDatabase().catch((error) => {
    console.error('❌ Seed database gagal:', error);
    process.exit(1);
});

