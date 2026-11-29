import dotenv from 'dotenv';

// Urutan sama seperti src/scripts/seedSettings.ts: .env.local menimpa .env
dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });
