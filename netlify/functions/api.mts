// Netlify Functions v2 (Node runtime) — menjalankan seluruh API /api/*
// dalam deploy yang sama dengan frontend. Path dideklarasikan lewat
// `config.path`, sehingga tidak perlu redirect di netlify.toml.
//
// App dimuat lazy (dynamic import) di dalam handler + env divalidasi dulu,
// sehingga jika ada yang salah (mis. scope env var hanya "Builds" padahal
// function butuh "Functions"/"Runtime"), admin melihat pesan JSON yang
// jelas di /api/auth/session — bukan 502 tanpa keterangan.

// Env yang wajib sudah terbaca di runtime function (bukan hanya saat build).
const REQUIRED_ENV = ['NEONDB_CONNECTION_STRING', 'JWT_SECRET'];

type Handler = (req: Request, context: unknown) => Response | Promise<Response>;
let cached: Handler | null = null;

async function initHandler(): Promise<Handler> {
    const mod = await import('../../server/app');
    const modAny = mod as unknown as { createApp?: unknown; default?: { createApp?: unknown } };
    const createApp =
        typeof modAny.createApp === 'function'
            ? modAny.createApp
            : (modAny.default?.createApp as () => import('hono').Hono);

    const { handle } = await import('@hono/netlify');
    return handle(createApp());
}

export default async function netlifyApi(req: Request, context: unknown): Promise<Response> {
    // 1. Validasi env runtime — penyebab 502 paling umum adalah scope
    //    env var yang hanya "Builds" sehingga function tidak bisa membacanya.
    const missing = REQUIRED_ENV.filter((key) => !process.env[key]);
    if (missing.length > 0) {
        console.error('Env tidak terbaca di function runtime:', missing.join(', '));
        return new Response(
            JSON.stringify({
                error:
                    `Env var belum terbaca di function runtime: ${missing.join(', ')}. ` +
                    'Periksa Netlify → Site configuration → Environment variables → ' +
                    'edit variabel → pastikan scope mencakup Builds, Functions, dan Runtime, ' +
                    'lalu deploy ulang.',
            }),
            { status: 500, headers: { 'Content-Type': 'application/json' } },
        );
    }

    // 2. Muat app sekali (cache), tangkap error inisialisasi sebagai JSON.
    if (!cached) {
        try {
            cached = await initHandler();
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            console.error('API init gagal:', message);
            return new Response(JSON.stringify({ error: `API init gagal: ${message}` }), {
                status: 500,
                headers: { 'Content-Type': 'application/json' },
            });
        }
    }

    return cached(req, context);
}

export const config = {
    path: '/api/*',
};
