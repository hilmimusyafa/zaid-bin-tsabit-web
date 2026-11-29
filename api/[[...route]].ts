import { handle } from '@hono/vercel';
import { createApp } from '../server/app';

// Vercel Functions — menjalankan seluruh API /api/* dalam deploy yang sama
// dengan frontend Vite. Runtime Node (bukan Edge) karena memakai bcryptjs,
// fs (cache gambar), dan @neondatabase/serverless.

const app = createApp();

export const runtime = 'nodejs';

// Gallery validate punya timeout upstream 15 detik — default Vercel 10s
// di paket gratis bisa memotongnya, jadi naikkan.
export const maxDuration = 30;

export const GET = handle(app);
export const POST = handle(app);
export const PUT = handle(app);
export const DELETE = handle(app);
export const OPTIONS = handle(app);
