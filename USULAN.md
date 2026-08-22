Bisa. Kita bikin versi yang **sekali setup lalu admin tinggal mengelola Google Drive**. API-nya punya:

* ✅ Auto-detect folder tahun baru (`2027`, `2028`, dst.)
* ✅ Cache agar tidak scan Drive setiap request
* ✅ Filter tahun
* ✅ Pagination
* ✅ Hanya membaca file gambar
* ✅ Sorting tahun terbaru
* ✅ Sorting foto berdasarkan nama
* ✅ Error handling
* ✅ Endpoint tetap sederhana

Struktur Drive yang didukung:

```text
Galeri
├── 2026
│   ├── foto-001.jpg
│   ├── foto-002.jpg
│   └── ...
├── 2025
│   ├── foto-001.jpg
│   └── ...
└── 2027
    └── ...
```

## 1. Apps Script final

Ganti seluruh isi `Code.gs` dengan ini:

```javascript
/**
 * ============================================
 * GOOGLE DRIVE GALLERY API
 * ============================================
 *
 * Struktur Drive:
 *
 * Galeri/
 * ├── 2026/
 * │   ├── foto1.jpg
 * │   └── foto2.jpg
 * ├── 2025/
 * │   └── foto3.jpg
 * └── 2027/
 *     └── foto4.jpg
 *
 * Endpoint:
 *
 * GET /exec
 * GET /exec?action=years
 * GET /exec?action=photos&year=2026
 * GET /exec?action=photos&year=2026&page=1&limit=30
 *
 */


// ============================================
// CONFIGURATION
// ============================================

const ROOT_FOLDER_ID = "GANTI_DENGAN_FOLDER_ID_KAMU";

// Cache selama 10 menit
const CACHE_DURATION = 600;

// Default jumlah foto per halaman
const DEFAULT_LIMIT = 30;

// Maximum foto yang boleh diminta per request
const MAX_LIMIT = 100;


// ============================================
// MAIN ENTRY POINT
// ============================================

function doGet(e) {

  try {

    const params = e && e.parameter
      ? e.parameter
      : {};

    const action = params.action || "years";

    switch (action) {

      case "years":
        return getYears();

      case "photos":
        return getPhotos(params);

      default:
        return jsonResponse({
          success: false,
          error: "Unknown action",
          availableActions: [
            "years",
            "photos"
          ]
        });

    }

  } catch (error) {

    console.error(error);

    return jsonResponse({
      success: false,
      error: error.message
    });

  }

}


// ============================================
// GET YEARS
// ============================================

function getYears() {

  const cache = CacheService.getScriptCache();

  const cacheKey = "gallery_years";

  const cached = cache.get(cacheKey);

  if (cached) {

    return jsonResponse({
      success: true,
      cached: true,
      data: JSON.parse(cached)
    });

  }


  // Scan folder utama
  const root = DriveApp.getFolderById(ROOT_FOLDER_ID);

  const folders = root.getFolders();

  const years = [];


  while (folders.hasNext()) {

    const folder = folders.next();

    const folderName = folder.getName();

    /*
     * Hanya folder yang namanya berupa tahun.
     *
     * Contoh:
     * 2026 -> diterima
     * 2025 -> diterima
     * MPLS -> diabaikan
     */

    if (!/^\d{4}$/.test(folderName)) {
      continue;
    }


    years.push({
      year: folderName,
      folderId: folder.getId()
    });

  }


  // Tahun terbaru terlebih dahulu
  years.sort((a, b) => {
    return Number(b.year) - Number(a.year);
  });


  /*
   * Cache hanya data tahun.
   *
   * Jika admin membuat folder 2027,
   * folder tersebut akan terdeteksi ketika
   * cache expired.
   */

  cache.put(
    cacheKey,
    JSON.stringify(years),
    CACHE_DURATION
  );


  return jsonResponse({
    success: true,
    cached: false,
    data: years
  });

}


// ============================================
// GET PHOTOS
// ============================================

function getPhotos(params) {

  const year = params.year;

  if (!year) {

    return jsonResponse({
      success: false,
      error: "Parameter 'year' wajib diisi."
    });

  }


  /*
   * Validasi format tahun
   */

  if (!/^\d{4}$/.test(year)) {

    return jsonResponse({
      success: false,
      error: "Format tahun tidak valid."
    });

  }


  /*
   * Pagination
   */

  let page = parseInt(params.page || "1", 10);

  let limit = parseInt(
    params.limit || DEFAULT_LIMIT,
    10
  );


  if (isNaN(page) || page < 1) {
    page = 1;
  }

  if (isNaN(limit) || limit < 1) {
    limit = DEFAULT_LIMIT;
  }

  if (limit > MAX_LIMIT) {
    limit = MAX_LIMIT;
  }


  // ==========================================
  // CACHE
  // ==========================================

  const cache = CacheService.getScriptCache();

  const cacheKey = `gallery_photos_${year}`;

  const cached = cache.get(cacheKey);

  let photos;


  if (cached) {

    photos = JSON.parse(cached);

  } else {

    photos = scanYearFolder(year);

    /*
     * Cache hasil scan.
     *
     * Maksimal 10 menit.
     */

    cache.put(
      cacheKey,
      JSON.stringify(photos),
      CACHE_DURATION
    );

  }


  // ==========================================
  // PAGINATION
  // ==========================================

  const totalPhotos = photos.length;

  const totalPages = Math.ceil(
    totalPhotos / limit
  );


  /*
   * Jika page terlalu besar,
   * return array kosong daripada error.
   */

  const startIndex =
    (page - 1) * limit;

  const endIndex =
    startIndex + limit;


  const paginatedPhotos =
    photos.slice(
      startIndex,
      endIndex
    );


  return jsonResponse({

    success: true,

    cached: Boolean(cached),

    data: {

      year,

      photos: paginatedPhotos,

      pagination: {

        page,

        limit,

        totalPhotos,

        totalPages,

        hasNextPage:
          page < totalPages,

        hasPreviousPage:
          page > 1

      }

    }

  });

}


// ============================================
// SCAN YEAR FOLDER
// ============================================

function scanYearFolder(year) {

  const root =
    DriveApp.getFolderById(
      ROOT_FOLDER_ID
    );


  const folders =
    root.getFolders();


  let yearFolder = null;


  /*
   * Cari folder berdasarkan nama tahun
   */

  while (folders.hasNext()) {

    const folder =
      folders.next();

    if (
      folder.getName() === year
    ) {

      yearFolder = folder;

      break;

    }

  }


  if (!yearFolder) {

    throw new Error(
      `Folder tahun ${year} tidak ditemukan.`
    );

  }


  // ==========================================
  // SCAN PHOTOS
  // ==========================================

  const files =
    yearFolder.getFiles();

  const photos = [];


  while (files.hasNext()) {

    const file =
      files.next();


    const mimeType =
      file.getMimeType();


    /*
     * Hanya gambar
     */

    if (
      !mimeType.startsWith("image/")
    ) {

      continue;

    }


    photos.push({

      id: file.getId(),

      name: file.getName(),

      mimeType,

      imageUrl:
        `https://drive.google.com/uc?export=view&id=${file.getId()}`

    });

  }


  /*
   * Sorting berdasarkan nama file
   */

  photos.sort((a, b) => {

    return a.name.localeCompare(
      b.name,
      undefined,
      {
        numeric: true,
        sensitivity: "base"
      }
    );

  });


  return photos;

}


// ============================================
// JSON RESPONSE
// ============================================

function jsonResponse(data) {

  return ContentService

    .createTextOutput(
      JSON.stringify(data)
    )

    .setMimeType(
      ContentService.MimeType.JSON
    );

}
```

---

# 2. API yang tersedia

Sekarang API kita punya dua endpoint utama.

### Mendapatkan semua tahun

```text
?action=years
```

Contoh:

```text
https://script.google.com/macros/s/XXXXX/exec?action=years
```

Response:

```json
{
  "success": true,
  "data": [
    {
      "year": "2027",
      "folderId": "..."
    },
    {
      "year": "2026",
      "folderId": "..."
    },
    {
      "year": "2025",
      "folderId": "..."
    }
  ]
}
```

---

# 3. Mendapatkan foto 2026

```text
?action=photos&year=2026
```

Default:

```text
30 foto
```

Response:

```json
{
  "success": true,
  "data": {
    "year": "2026",
    "photos": [
      {
        "id": "xxx",
        "name": "foto1.jpg",
        "mimeType": "image/jpeg",
        "imageUrl": "https://drive.google.com/..."
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 30,
      "totalPhotos": 127,
      "totalPages": 5,
      "hasNextPage": true,
      "hasPreviousPage": false
    }
  }
}
```

---

# 4. Pagination

Misalnya ingin halaman kedua:

```text
?action=photos&year=2026&page=2
```

atau:

```text
?action=photos&year=2026&page=2&limit=50
```

Maximum:

```text
limit=100
```

Jadi website **tidak akan mengambil ribuan foto sekaligus**.

---

# 5. Auto-detect tahun

Ini bagian yang penting untuk admin.

Misalnya sekarang:

```text
Galeri/
├── 2026/
├── 2025/
└── 2024/
```

Admin tahun depan cukup:

```text
Galeri/
├── 2027/    ← BUAT BARU
├── 2026/
├── 2025/
└── 2024/
```

Tidak perlu melakukan apa-apa di Apps Script.

API otomatis akan melihat:

```text
2027
2026
2025
2024
```

Folder seperti:

```text
Galeri/
├── 2027/
├── 2026/
├── Backup/
├── Temp/
└── Dokumentasi/
```

akan menghasilkan:

```json
[
  {
    "year": "2027"
  },
  {
    "year": "2026"
  }
]
```

`Backup`, `Temp`, dan `Dokumentasi` otomatis diabaikan.

---

# 6. Ada satu catatan penting tentang cache

Kita menggunakan cache:

```javascript
const CACHE_DURATION = 600;
```

Artinya sekitar **10 menit**.

Misalnya admin baru membuat:

```text
2027/
```

Website tidak harus langsung melihatnya pada detik yang sama.

Paling lama sekitar cache expiry.

Jadi secara praktis:

```text
Admin buat folder 2027
        ↓
tunggu cache expire
        ↓
Website melihat 2027
```

Ini **sengaja** dilakukan supaya Drive tidak terus-menerus di-scan.

---

# 7. Next.js API

`lib/gallery.ts`:

```typescript
export interface GalleryYear {
  year: string;
  folderId: string;
}

export interface Photo {
  id: string;
  name: string;
  mimeType: string;
  imageUrl: string;
}

export interface Pagination {
  page: number;
  limit: number;
  totalPhotos: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface GalleryPhotosResponse {
  success: boolean;
  cached: boolean;
  data: {
    year: string;
    photos: Photo[];
    pagination: Pagination;
  };
}


const API_URL =
  process.env.GALLERY_API_URL!;


// ============================================
// YEARS
// ============================================

export async function getGalleryYears() {

  const response = await fetch(
    `${API_URL}?action=years`,
    {
      next: {
        revalidate: 300,
        tags: ["gallery-years"]
      }
    }
  );


  if (!response.ok) {
    throw new Error(
      "Failed to fetch gallery years"
    );
  }


  const result = await response.json();


  if (!result.success) {
    throw new Error(
      result.error ||
      "Gallery API failed"
    );
  }


  return result.data as GalleryYear[];

}


// ============================================
// PHOTOS
// ============================================

export async function getGalleryPhotos(
  year: string,
  page = 1,
  limit = 30
) {

  const url =
    new URL(API_URL);

  url.searchParams.set(
    "action",
    "photos"
  );

  url.searchParams.set(
    "year",
    year
  );

  url.searchParams.set(
    "page",
    String(page)
  );

  url.searchParams.set(
    "limit",
    String(limit)
  );


  const response =
    await fetch(
      url.toString(),
      {
        next: {
          revalidate: 300,
          tags: [
            `gallery-${year}`
          ]
        }
      }
    );


  if (!response.ok) {
    throw new Error(
      "Failed to fetch gallery photos"
    );
  }


  const result =
    await response.json();


  if (!result.success) {
    throw new Error(
      result.error ||
      "Gallery API failed"
    );
  }


  return result.data
    as GalleryPhotosResponse["data"];

}
```

---

# 8. Environment variable

`.env.local`

```env
GALLERY_API_URL=https://script.google.com/macros/s/XXXXX/exec
```

Setelah itu restart:

```bash
npm run dev
```

---

# 9. Penggunaan di Next.js

Untuk halaman:

```text
/gallery
```

gunakan:

```tsx
import { getGalleryYears } from "@/lib/gallery";

export default async function GalleryPage() {

  const years =
    await getGalleryYears();

  return (
    <div>

      <h1>Gallery</h1>

      <div>
        {years.map((item) => (

          <a
            key={item.year}
            href={`/gallery/${item.year}`}
          >
            {item.year}
          </a>

        ))}
      </div>

    </div>
  );
}
```

Kemudian:

```text
/gallery/2026
```

bisa mengambil:

```tsx
const gallery =
  await getGalleryPhotos(
    "2026",
    1,
    30
  );
```

---

# 10. Yang paling penting: admin workflow

Setelah kamu melakukan setup sekali, workflow admin benar-benar seperti ini:

```text
                    ADMIN
                      │
                      ▼
                Google Drive
                      │
              ┌───────┴───────┐
              │               │
            2026             2027
              │               │
          upload foto     upload foto
              │               │
              └───────┬───────┘
                      │
                      ▼
                WEBSITE AUTO
```

Admin **tidak perlu**:

```text
❌ Apps Script
❌ API
❌ Next.js
❌ database
❌ deploy
❌ coding
❌ memasukkan folder ID lagi
❌ memberitahu developer setiap ada tahun baru
```

Mereka cuma:

> **Buat folder tahun → masukkan foto.**

---

## ⚠️ Satu hal yang perlu kamu lakukan sekarang

Sebelum kita anggap selesai, **jangan langsung deploy kode ini ke production tanpa mengetesnya**.

Tes urutannya:

```text
1. Deploy Apps Script
        ↓
2. ?action=years
        ↓
3. Pastikan 2026/2025 muncul
        ↓
4. ?action=photos&year=2026
        ↓
5. Pastikan foto muncul
        ↓
6. ?action=photos&year=2026&page=2
        ↓
7. Pastikan pagination bekerja
        ↓
8. Buat folder test "2027"
        ↓
9. Tunggu cache expire / clear cache
        ↓
10. ?action=years
        ↓
11. 2027 muncul
```

**Dan satu improvement yang sangat aku rekomendasikan setelah ini:** jangan langsung menampilkan `<img>` dari semua foto. Kita bisa bikin **lazy loading + thumbnail + lightbox**, karena kalau satu tahun punya 500–1.000 foto, masalah berikutnya kemungkinan bukan lagi rate limit API, tapi **Google Drive image loading dan bandwidth/browser**.
