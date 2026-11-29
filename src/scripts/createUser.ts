import { neon } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env' });

async function createUser(username: string, password: string) {
    if (!process.env.NEONDB_CONNECTION_STRING) {
        console.error('❌ NEONDB_CONNECTION_STRING tidak ditemukan di .env.local');
        process.exit(1);
    }

    const sql = neon(process.env.NEONDB_CONNECTION_STRING);
    const hashedPassword = await bcrypt.hash(password, 10);

    try {
        const result = await sql`
        INSERT INTO users (username, hashed_password)
        VALUES (${username}, ${hashedPassword})
        RETURNING id, username;
        `;
        console.log('✅ User berhasil dibuat:', result[0]);
    } catch (error) {
        if (error instanceof Error && error.message.includes('duplicate key')) {
            console.error('❌ Gagal: Username sudah digunakan.');
        } else {
            console.error('❌ Error database:', error);
        }
    }
}

const username = process.argv[2];
const password = process.argv[3];

if (!username || !password) {
    console.log('Penggunaan: npx tsx scripts/createUser.ts <username> <password>');
    process.exit(1);
}

createUser(username, password);