import { Router } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { getSession } from '../lib/auth';
import { getGallery } from '../lib/gallery';
import {
    createGalleryValidationUrl,
    extractGoogleDriveFolderId,
} from '../../src/lib/gallery-url';

const router = Router();

// GET /api/gallery — ported dari pemanggilan getGallery() di src/app/kabar/galeri/page.tsx
router.get('/', async (_req, res) => {
    return res.json(await getGallery());
});

// ===== Proxy gambar Google Drive (solusi rate limit) =====
//
// Sebelumnya setiap pengunjung memuat gambar langsung dari Google
// (drive.google.com/thumbnail -> 302 ke lh3.googleusercontent.com dengan
// cache-control: no-store). Banyak foto x banyak pengunjung bisa kena rate
// limit Google sehingga gambar tampil rusak.
//
// Kini browser memuat dari /api/gallery/image/<fileId>:
//  - cache disk permanen di server (ID file Drive tidak berubah — foto yang
//    diganti mendapat ID baru, jadi aman di-cache selamanya)
//  - Cache-Control immutable: browser juga tidak minta ulang selama 30 hari
//  - single-flight: banyak request bersamaan untuk foto yang sama hanya
//    memicu satu fetch ke Google
//  - batas 5 fetch paralel + retry dengan jeda saat Google menjawab 429/5xx
//  - jika Google tetap gagal, fallback redirect ke URL Google langsung

const DRIVE_ID_PATTERN = /^[A-Za-z0-9_-]{10,}$/;
const IMAGE_CACHE_CONTROL = 'public, max-age=2592000, immutable'; // 30 hari
const UPSTREAM_CONCURRENCY = 5;
const UPSTREAM_RETRIES = 3;
const NEGATIVE_CACHE_TTL_MS = 60 * 60 * 1000;

const IMAGE_CACHE_DIR = path.join(__dirname, '..', '.cache', 'gallery-images');
fs.mkdirSync(IMAGE_CACHE_DIR, { recursive: true });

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
router.get('/image/:fileId', async (req, res) => {
    const { fileId } = req.params;

    if (!DRIVE_ID_PATTERN.test(fileId)) {
        return res.status(400).json({ error: 'ID file tidak valid.' });
    }

    const etag = `"${fileId}-v1"`;
    if (req.headers['if-none-match'] === etag) {
        res.setHeader('Cache-Control', IMAGE_CACHE_CONTROL);
        return res.status(304).end();
    }

    const paths = cachedPaths(fileId);

    try {
        let buffer: Buffer;

        if (fs.existsSync(paths.data) && fs.existsSync(paths.meta)) {
            buffer = fs.readFileSync(paths.data);
            res.setHeader('X-Gallery-Cache', 'HIT');
        } else {
            const negativeUntil = negativeCache.get(fileId);
            if (negativeUntil && Date.now() < negativeUntil) {
                return res.redirect(302, driveFallbackUrl(fileId));
            }

            buffer = await withUpstreamSlot(() => {
                const existing = inflight.get(fileId);
                if (existing) return existing;
                const promise = fetchDriveImage(fileId).finally(() => inflight.delete(fileId));
                inflight.set(fileId, promise);
                return promise;
            });
            res.setHeader('X-Gallery-Cache', 'MISS');
        }

        const meta = JSON.parse(fs.readFileSync(paths.meta, 'utf8')) as CachedImageMeta;
        res.setHeader('Cache-Control', IMAGE_CACHE_CONTROL);
        res.setHeader('ETag', etag);
        res.setHeader('Content-Type', meta.contentType);
        return res.send(buffer);
    } catch (error) {
        const status = (error as { status?: number }).status;
        if (status === 404) {
            negativeCache.set(fileId, Date.now() + NEGATIVE_CACHE_TTL_MS);
        } else {
            console.error('Gallery image proxy error:', error);
        }
        // Fallback: biarkan browser mencoba langsung ke Google.
        return res.redirect(302, driveFallbackUrl(fileId));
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

// POST /api/gallery/validate — ported dari src/app/api/gallery/validate/route.ts
router.post('/validate', async (req, res) => {
  const session = await getSession(req);
  if (!session) {
    return res.status(401).json(
      { success: false, message: "Sesi tidak valid. Silakan login ulang." },
    );
  }

  const body = (req.body ?? {}) as { gdriveLink?: unknown; scriptGallery?: unknown };

  const gdriveLink =
    typeof body.gdriveLink === "string" ? body.gdriveLink.trim() : "";
  const scriptGallery =
    typeof body.scriptGallery === "string" ? body.scriptGallery.trim() : "";
  const expectedFolderId = extractGoogleDriveFolderId(gdriveLink);
  const validationUrl = createGalleryValidationUrl(scriptGallery);

  if (!expectedFolderId) {
    return res.status(400).json(
      { success: false, message: "Link folder Google Drive tidak valid." },
    );
  }

  if (!validationUrl) {
    return res.status(400).json(
      {
        success: false,
        message:
          "Gunakan URL Web app Google Apps Script yang berakhiran /exec.",
      },
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);

  try {
    const response = await fetch(validationUrl, {
      redirect: "follow",
      signal: controller.signal,
    });

    if (!response.ok) {
      return res.status(502).json(
        {
          success: false,
          message: `Apps Script merespons dengan status HTTP ${response.status}.`,
        },
      );
    }

    let payload: ValidationPayload;

    try {
      payload = (await response.json()) as ValidationPayload;
    } catch {
      return res.status(502).json(
        {
          success: false,
          message:
            "Respons bukan JSON yang valid. Pastikan deployment dapat diakses oleh Anyone.",
        },
      );
    }

    if (
      payload.service !== "zaid-bin-tsabit-gallery" ||
      payload.route !== "validate"
    ) {
      return res.status(422).json(
        {
          success: false,
          message:
            "Respons tidak dikenali. Tempel kode terbaru lalu deploy sebagai versi baru.",
        },
      );
    }

    if (!payload.success) {
      return res.status(422).json(
        {
          success: false,
          message: payload.message || "Apps Script tidak dapat mengakses folder.",
        },
      );
    }

    if (payload.data?.folderId !== expectedFolderId) {
      return res.status(422).json(
        {
          success: false,
          message:
            "Apps Script terhubung, tetapi ID foldernya berbeda dari link Google Drive pada langkah 2.",
        },
      );
    }

    const folderName = payload.data.folderName || "folder galeri";
    const totalYearFolders = payload.data.totalYearFolders ?? 0;
    const invalidFolders = Array.isArray(payload.data.invalidFolders)
      ? payload.data.invalidFolders
      : [];
    const warning =
      invalidFolders.length > 0
        ? ` ${invalidFolders.length} folder diabaikan karena namanya bukan format empat digit tahun.`
        : "";

    return res.json({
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
      error instanceof Error && error.name === "AbortError";

    return res.status(502).json(
      {
        success: false,
        message: isTimeout
          ? "Apps Script tidak merespons dalam 15 detik."
          : "Tidak dapat terhubung ke Apps Script.",
      },
    );
  } finally {
    clearTimeout(timeout);
  }
});

export default router;
