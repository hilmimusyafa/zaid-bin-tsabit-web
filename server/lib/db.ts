import { neon } from '@neondatabase/serverless';

if (!process.env.NEONDB_CONNECTION_STRING) {
    throw new Error('NEONDB_CONNECTION_STRING tidak ditemukan di .env');
}

export const sql = neon(process.env.NEONDB_CONNECTION_STRING);
