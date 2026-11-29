import { neon } from '@neondatabase/serverless';
import { config } from 'dotenv';
import { seedDatabase } from '../../server/lib/seed';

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

seedDatabase(sql).catch((error) => {
    console.error('❌ Seed database gagal:', error);
    process.exit(1);
});
