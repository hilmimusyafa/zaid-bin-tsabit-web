import { Hono } from 'hono';
import fs from 'node:fs';
import path from 'node:path';
import { getSession } from '../lib/auth';
import { getGallery } from '../lib/gallery';
import {
    createGalleryValidationUrl,
    extractGoogleDriveFolderId,
} from '../../src/lib/gallery-url';

const app = new Hono();

// GET /api/gallery — ported dari pemanggilan getGallery() di halaman galeri
app.get('/', async (c) => {
    return c.json(await getGallery());
});

// ===== Proxy gambar Google Drive (solusi rate limit) =====
//
// Browser memuat gambar dari /api/gallery/image/<fileId>:
//  - cache disk permanen (ID file Drive tidak berubah — foto yang diganti
//    mendapat ID baru, jadi aman di-cache selamanya)
//  - Cache-Control immutable 30 hari: browser tidak minta ulang
//  - single-flight: request bersamaan untuk foto yang sama = satu fetch
//  - batas 5 fetch paralel + retry dengan jeda saat Google menjawab 429/5xx
//  - jika Google tetap gagal, fallback redirect ke URL Google langsung
//
// Serverless (Netlify/Vercel) tidak punya disk persisten → cache memakai
// /tmp (tetap bertahan selama instance hang); browser cache tetap
// pekerja utamanya.

const DRIVE_ID_PATTERN = /^[A-Za-z0-9_-]{10,}$/;
const IMAGE_CACHE_CONTROL = 'public, max-age=2592000, immutable'; // 30 hari
const UPSTREAM_CONCURRENCY = 5;
const UPSTREAM_RETRIES = 3;
const NEGATIVE_CACHE_TTL_MS = 60 * 60 * 1000;

// Serverless (Netlify/Vercel) memakai filesystem read-only untuk kode —
// hanya /tmp yang bisa ditulis. Coba kandidat berurutan, pakai yang
// pertama berhasil dibuat.
function resolveImageCacheDir(): string {
    const candidates: string[] = [];
    if (process.env.IMAGE_CACHE_DIR) candidates.push(process.env.IMAGE_CACHE_DIR);
    candidates.push(
        path.join(process.cwd(), 'server', '.cache', 'gallery-images'), // Node/Render
        '/tmp/zbt-gallery-images',                                       // serverless
    );
    for (const dir of candidates) {
        try {
            fs.mkdirSync(dir, { recursive: true });
            return dir;
        } catch {
            // Read-only / gagal → coba kandidat berikutnya.
        }
    }
    throw new Error('Tidak ada direktori cache gambar yang bisa ditulis.');
}

const IMAGE_CACHE_DIR = resolveImageCacheDir();

interface CachedImageMeta {
    contentType: string;
}

// Satu upstream fetch per fileId walau banyak visitor datang bersamaan.
const inflight = new Map<string, Promise<Buffer>>();

// Semaphore sederhana agar fetch ke Google tidak lebih dari 5 paralel.
let activeFetches = 0;
const slotWaiters: (() => void)[] = [];

async function withUpstreamSlot<T>(fn: () => Promise<T>): Promise<T> {
    if (activeFetches >= UPSTREAM_CONCURRENCY) {
        await new Promise<void>((resolve) => slotWaiters.push(resolve));
    }
    activeFetches++;
    try {
        return await fn();
    } finally {
        activeFetches--;
        slotWaiters.shift()?.();
    }
}

// File yang sudah pasti tidak ada (terhapus): jangan tanya Google lagi
// selama 1 jam, langsung fallback.
const negativeCache = new Map<string, number>();

function cachedPaths(fileId: string) {
    return {
        data: path.join(IMAGE_CACHE_DIR, fileId),
        meta: path.join(IMAGE_CACHE_DIR, `${fileId}.meta`),
    };
}

function driveFallbackUrl(fileId: string): string {
    return `https://drive.google.com/thumbnail?id=${fileId}&sz=w800`;
}

async function fetchDriveImage(fileId: string): Promise<Buffer> {
    // lh3.googleusercontent.com langsung, tanpa redirect drive.google.com.
    const url = `https://lh3.googleusercontent.com/d/${fileId}=w800`;
    let lastError: unknown;

    for (let attempt = 1; attempt <= UPSTREAM_RETRIES; attempt++) {
        try {
            const res = await fetch(url, { redirect: 'follow' });

            if (res.ok) {
                const contentType = res.headers.get('content-type') ?? '';
                if (!contentType.startsWith('image/')) {
                    throw Object.assign(new Error(`Bukan gambar: ${contentType}`), { status: 404 });
                }

                const buffer = Buffer.from(await res.arrayBuffer());
                const paths = cachedPaths(fileId);
                fs.writeFileSync(paths.data, buffer);
                fs.writeFileSync(paths.meta, JSON.stringify({ contentType } satisfies CachedImageMeta));
                return buffer;
            }

            // Terhapus / tidak dibagikan: tidak ada gunanya dicoba lagi.
            if (res.status === 404 || res.status === 403) {
                throw Object.assign(new Error(`Drive ${res.status}`), { status: res.status });
            }

            // Rate limit (429) atau gangguan Google (5xx): coba lagi dengan jeda.
            lastError = new Error(`Drive merespons ${res.status}`);
        } catch (error) {
            if ((error as { status?: number }).status) throw error;
            lastError = error;
        }

        await new Promise((resolve) => setTimeout(resolve, attempt * 750));
    }

    throw lastError ?? new Error('Gagal mengambil gambar.');
}

// GET /api/gallery/image/:fileId
app.get('/image/:fileId', async (c) => {
    const fileId = c.req.param('fileId');

    if (!DRIVE_ID_PATTERN.test(fileId)) {
        return c.json({ error: 'ID file tidak valid.' }, 400);
    }

    const etag = `"${fileId}-v1"`;
    if (c.req.header('If-None-Match') === etag) {
        c.header('Cache-Control', IMAGE_CACHE_CONTROL);
        return c.body(null, 304);
    }

    const paths = cachedPaths(fileId);

    try {
        let buffer: Buffer;
        let cacheHit: boolean;

        if (fs.existsSync(paths.data) && fs.existsSync(paths.meta)) {
            buffer = fs.readFileSync(paths.data);
            cacheHit = true;
        } else {
            const negativeUntil = negativeCache.get(fileId);
            if (negativeUntil && Date.now() < negativeUntil) {
                return c.redirect(driveFallbackUrl(fileId), 302);
            }

            buffer = await withUpstreamSlot(() => {
                const existing = inflight.get(fileId);
                if (existing) return existing;
                const promise = fetchDriveImage(fileId).finally(() => inflight.delete(fileId));
                inflight.set(fileId, promise);
                return promise;
            });
            cacheHit = false;
        }

        const meta = JSON.parse(fs.readFileSync(paths.meta, 'utf8')) as CachedImageMeta;
        return c.body(new Uint8Array(buffer), 200, {
            'Cache-Control': IMAGE_CACHE_CONTROL,
            ETag: etag,
            'Content-Type': meta.contentType,
            'X-Gallery-Cache': cacheHit ? 'HIT' : 'MISS',
        });
    } catch (error) {
        const status = (error as { status?: number }).status;
        if (status === 404) {
            negativeCache.set(fileId, Date.now() + NEGATIVE_CACHE_TTL_MS);
        } else {
            console.error('Gallery image proxy error:', error);
        }
        // Fallback: biarkan browser mencoba langsung ke Google.
        return c.redirect(driveFallbackUrl(fileId), 302);
    }
});

interface ValidationPayload {
  success?: boolean;
  service?: string;
  route?: string;
  message?: string;
  data?: {
    folderId?: string;
    folderName?: string;
    totalYearFolders?: number;
    invalidFolders?: string[];
  };
}

// POST /api/gallery/validate — ported dari route handler Netlify-era sebelumnya
app.post('/validate', async (c) => {
  const session = await getSession(c);
  if (!session) {
    return c.json({ success: false, message: 'Sesi tidak valid. Silakan login ulang.' }, 401);
  }

  const body = (await c.req.json<Record<string, unknown>>().catch(() => ({}))) as Record<string, unknown>;

  const gdriveLink =
    typeof body.gdriveLink === 'string' ? body.gdriveLink.trim() : '';
  const scriptGallery =
    typeof body.scriptGallery === 'string' ? body.scriptGallery.trim() : '';
  const expectedFolderId = extractGoogleDriveFolderId(gdriveLink);
  const validationUrl = createGalleryValidationUrl(scriptGallery);

  if (!expectedFolderId) {
    return c.json({ success: false, message: 'Link folder Google Drive tidak valid.' }, 400);
  }

  if (!validationUrl) {
    return c.json({
      success: false,
      message: 'Gunakan URL Web app Google Apps Script yang berakhiran /exec.',
    }, 400);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);

  try {
    const response = await fetch(validationUrl, {
      redirect: 'follow',
      signal: controller.signal,
    });

    if (!response.ok) {
      return c.json({
        success: false,
        message: `Apps Script merespons dengan status HTTP ${response.status}.`,
      }, 502);
    }

    let payload: ValidationPayload;

    try {
      payload = (await response.json()) as ValidationPayload;
    } catch {
      return c.json({
        success: false,
        message: 'Respons bukan JSON yang valid. Pastikan deployment dapat diakses oleh Anyone.',
      }, 502);
    }

    if (
      payload.service !== 'zaid-bin-tsabit-gallery' ||
      payload.route !== 'validate'
    ) {
      return c.json({
        success: false,
        message: 'Respons tidak dikenali. Tempel kode terbaru lalu deploy sebagai versi baru.',
      }, 422);
    }

    if (!payload.success) {
      return c.json({
        success: false,
        message: payload.message || 'Apps Script tidak dapat mengakses folder.',
      }, 422);
    }

    if (payload.data?.folderId !== expectedFolderId) {
      return c.json({
        success: false,
        message: 'Apps Script terhubung, tetapi ID foldernya berbeda dari link Google Drive pada langkah 2.',
      }, 422);
    }

    const folderName = payload.data.folderName || 'folder galeri';
    const totalYearFolders = payload.data.totalYearFolders ?? 0;
    const invalidFolders = Array.isArray(payload.data.invalidFolders)
      ? payload.data.invalidFolders
      : [];
    const warning =
      invalidFolders.length > 0
        ? ` ${invalidFolders.length} folder diabaikan karena namanya bukan format empat digit tahun.`
        : '';

    return c.json({
      success: true,
      message: `Koneksi aman dan sesuai ke “${folderName}” dengan ${totalYearFolders} folder tahun.${warning}`,
      details: {
        folderId: expectedFolderId,
        folderName,
        totalYearFolders,
        invalidFolders,
      },
    });
  } catch (error) {
    const isTimeout =
      error instanceof Error && error.name === 'AbortError';

    return c.json({
      success: false,
      message: isTimeout
        ? 'Apps Script tidak merespons dalam 15 detik.'
        : 'Tidak dapat terhubung ke Apps Script.',
    }, 502);
  } finally {
    clearTimeout(timeout);
  }
});

export default app;
