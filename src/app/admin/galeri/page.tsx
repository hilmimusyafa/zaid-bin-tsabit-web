"use client";

import { useEffect, useState } from "react";
import {
  getGaleriSettings,
  saveGaleriSettingsAction,
} from "../../../actions/settings";
import { checkSession } from "../../../actions/users";
import { Button } from "../../../components/button/button";
import { PageHero, PageSection } from "../../../components/layout/page-layout";
import SubNavbar from "../../../components/subnavbar/subnavbar";
import {
  extractGoogleDriveFolderId,
  isAppsScriptWebAppUrl,
} from "../../../lib/gallery-url";

const buildAppsScript = (folderId: string) => `const ROOT_FOLDER_ID = "${folderId}";
const SERVICE_NAME = "zaid-bin-tsabit-gallery";
const API_VERSION = "2.0.0";
const CACHE_DURATION = 7200; // Cache 10 menit

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const params = e && e.parameter ? e.parameter : {};
  const action = params.action || params.route || "gallery";

  if (action === "validate") {
    return validateConnection();
  }

  if (action === "years") {
    return getGalleryYears();
  }

  if (action === "photos") {
    return getGalleryPhotos(params);
  }

  return getGallery();
}

function validateConnection() {
  try {
    const root = DriveApp.getFolderById(ROOT_FOLDER_ID);
    const folders = root.getFolders();
    let totalYearFolders = 0;
    const invalidFolders = [];

    while (folders.hasNext()) {
      const folderName = folders.next().getName();

      if (/^\\d{4}$/.test(folderName)) {
        totalYearFolders++;
      } else {
        invalidFolders.push(folderName);
      }
    }

    return jsonResponse({
      success: true,
      service: SERVICE_NAME,
      version: API_VERSION,
      route: "validate",
      message: "Koneksi Google Drive berhasil.",
      data: {
        folderId: ROOT_FOLDER_ID,
        folderName: root.getName(),
        totalYearFolders,
        invalidFolders
      }
    });
  } catch (err) {
    return jsonResponse({
      success: false,
      service: SERVICE_NAME,
      version: API_VERSION,
      route: "validate",
      message: "Koneksi Google Drive gagal: " + err.toString()
    });
  }
}

function getGallery() {
  const cache = CacheService.getScriptCache();
  const cacheKey = "gallery_all_" + ROOT_FOLDER_ID;
  const cached = cache.get(cacheKey);

  if (cached) {
    return jsonResponse({
      success: true,
      service: SERVICE_NAME,
      version: API_VERSION,
      route: "gallery",
      cached: true,
      data: JSON.parse(cached)
    });
  }

  try {
    const root = DriveApp.getFolderById(ROOT_FOLDER_ID);
    const folders = root.getFolders();
    const result = [];

    while (folders.hasNext()) {
      const folder = folders.next();
      const year = folder.getName();

      if (!/^\\d{4}$/.test(year)) {
        continue;
      }

      const photos = [];
      const files = folder.getFiles();

      while (files.hasNext()) {
        const file = files.next();
        const mimeType = file.getMimeType();

        if (!mimeType.startsWith("image/")) {
          continue;
        }

        const fileId = file.getId();
        photos.push({
          id: fileId,
          name: file.getName(),
          mimeType,
          createdAt: file.getDateCreated(),
          imageUrl: \`https://drive.google.com/thumbnail?id=\${fileId}&sz=w800\`
        });
      }

      result.push({
        year,
        totalPhotos: photos.length,
        photos
      });
    }

    result.sort((a, b) => Number(b.year) - Number(a.year));

    try {
      cache.put(cacheKey, JSON.stringify(result), CACHE_DURATION);
    } catch (e) {}

    return jsonResponse({
      success: true,
      service: SERVICE_NAME,
      version: API_VERSION,
      route: "gallery",
      cached: false,
      data: result
    });
  } catch (err) {
    return jsonResponse({
      success: false,
      service: SERVICE_NAME,
      version: API_VERSION,
      route: "gallery",
      message: err.toString()
    });
  }
}

function getGalleryYears() {
  try {
    const root = DriveApp.getFolderById(ROOT_FOLDER_ID);
    const folders = root.getFolders();
    const years = [];

    while (folders.hasNext()) {
      const folder = folders.next();
      const year = folder.getName();

      if (!/^\\d{4}$/.test(year)) {
        continue;
      }

      years.push({
        year,
        folderId: folder.getId()
      });
    }

    years.sort((a, b) => Number(b.year) - Number(a.year));

    return jsonResponse({
      success: true,
      service: SERVICE_NAME,
      version: API_VERSION,
      data: years
    });
  } catch (err) {
    return jsonResponse({
      success: false,
      service: SERVICE_NAME,
      version: API_VERSION,
      message: err.toString()
    });
  }
}

function getGalleryPhotos(params) {
  const year = params.year;

  if (!year) {
    return jsonResponse({
      success: false,
      message: "Parameter year wajib diisi."
    });
  }

  try {
    const root = DriveApp.getFolderById(ROOT_FOLDER_ID);
    const folders = root.getFolders();
    let yearFolder = null;

    while (folders.hasNext()) {
      const folder = folders.next();
      if (folder.getName() === year) {
        yearFolder = folder;
        break;
      }
    }

    if (!yearFolder) {
      return jsonResponse({
        success: false,
        message: "Folder tahun " + year + " tidak ditemukan."
      });
    }

    const photos = [];
    const files = yearFolder.getFiles();

    while (files.hasNext()) {
      const file = files.next();
      const mimeType = file.getMimeType();

      if (!mimeType.startsWith("image/")) {
        continue;
      }

      const fileId = file.getId();
      photos.push({
        id: fileId,
        name: file.getName(),
        mimeType,
        createdAt: file.getDateCreated(),
        imageUrl: \`https://drive.google.com/thumbnail?id=\${fileId}&sz=w800\`
      });
    }

    photos.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: "base" }));

    return jsonResponse({
      success: true,
      service: SERVICE_NAME,
      version: API_VERSION,
      data: {
        year,
        photos
      }
    });
  } catch (err) {
    return jsonResponse({
      success: false,
      message: err.toString()
    });
  }
}`;

function StepHeading({
  number,
  title,
  description,
}: {
  number: number;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0c2b5e] text-sm font-bold text-white">
        {number}
      </span>
      <div>
        <h3 className="text-base font-bold text-[#0c2b5e] md:text-lg">
          {title}
        </h3>
        <p className="mt-1 text-sm leading-6 text-slate-500">{description}</p>
      </div>
    </div>
  );
}

export default function GaleriPage() {
  const [gdriveLink, setGdriveLink] = useState("");
  const [scriptGallery, setScriptGallery] = useState("");
  const [username, setUsername] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const [validationStatus, setValidationStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [validationMessage, setValidationMessage] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);

  const cleanGdriveLink = gdriveLink.trim();
  const extractedFolderId = extractGoogleDriveFolderId(cleanGdriveLink);
  const generatedCode = buildAppsScript(
    extractedFolderId ?? "ID_FOLDER_AKAN_TERISI_OTOMATIS",
  );

  useEffect(() => {
    async function loadSettings() {
      try {
        const [settings, session] = await Promise.all([
          getGaleriSettings(),
          checkSession(),
        ]);
        setGdriveLink(settings.gdriveLink);
        setScriptGallery(settings.scriptGallery);
        setUsername(session?.username ?? "");
      } catch (err) {
        console.error("Error loading gallery settings:", err);
      } finally {
        setIsLoadingData(false);
      }
    }

    loadSettings();
  }, []);

  const resetValidation = () => {
    setValidationStatus("idle");
    setValidationMessage("");
  };

  const handleDriveLinkChange = (value: string) => {
    setGdriveLink(value);
    setCopyStatus("idle");
    resetValidation();
    setError("");
    setSuccess("");
  };

  const handleScriptGalleryChange = (value: string) => {
    setScriptGallery(value);
    resetValidation();
    setError("");
    setSuccess("");
  };

  const handleCopyCode = async () => {
    if (!extractedFolderId) return;

    try {
      await navigator.clipboard.writeText(generatedCode);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };

  const handleValidateConnection = async () => {
    setError("");
    setSuccess("");
    setValidationMessage("");

    if (!extractedFolderId) {
      setValidationStatus("error");
      setValidationMessage("Masukkan link folder Google Drive yang valid.");
      return;
    }

    if (!isAppsScriptWebAppUrl(scriptGallery)) {
      setValidationStatus("error");
      setValidationMessage(
        "Gunakan URL Web app Google Apps Script yang berakhiran /exec.",
      );
      return;
    }

    setValidationStatus("loading");

    try {
      const response = await fetch("/api/gallery/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gdriveLink: cleanGdriveLink,
          scriptGallery: scriptGallery.trim(),
        }),
      });
      const result = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !result.success) {
        setValidationStatus("error");
        setValidationMessage(
          result.message || "Koneksi galeri tidak dapat divalidasi.",
        );
        return;
      }

      setValidationStatus("success");
      setValidationMessage(result.message || "Koneksi galeri berhasil.");
    } catch {
      setValidationStatus("error");
      setValidationMessage(
        "Tes koneksi gagal dijalankan. Periksa jaringan lalu coba lagi.",
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const cleanScriptGallery = scriptGallery.trim();

    if (!extractedFolderId) {
      setError("Masukkan link folder Google Drive yang valid pada langkah 2.");
      return;
    }

    if (!isAppsScriptWebAppUrl(cleanScriptGallery)) {
      setError(
        "Gunakan URL Web app Google Apps Script yang berakhiran /exec.",
      );
      return;
    }

    setIsLoading(true);

    try {
      const formData = new FormData();
      formData.append("GDRIVE_LINK", cleanGdriveLink);
      formData.append("SCRIPT_GALLERY", cleanScriptGallery);

      const result = await saveGaleriSettingsAction(formData);
      if (result?.error) {
        setError(result.error);
      } else {
        setSuccess("Link Google Drive dan Apps Script berhasil disimpan.");
      }
    } catch {
      setError("Terjadi kesalahan saat menyimpan pengaturan.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="internal-page w-full overflow-hidden bg-[var(--background)] font-sans">
      <PageHero
        title="Admin Panel"
        image="/modules/raw/facilities.webp"
        subtitle={
          <span className="mt-1 block text-sm text-white sm:text-base">
            Hallo, {username || "..."}
          </span>
        }
      />

      <SubNavbar section="admin" ariaLabel="Navigasi Admin" />

      <PageSection
        id="pengaturan-galeri"
        className="internal-content-section bg-[var(--background)]"
      >
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-[var(--foreground)] md:text-3xl">
            Pengaturan Galeri
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Ikuti langkah berikut untuk menghubungkan folder Google Drive dengan
            galeri website.
          </p>
        </div>

        {isLoadingData ? (
          <div className="rounded-lg bg-white p-8 text-center outline outline-1 outline-gray-300">
            <p className="text-sm text-slate-500">Memuat pengaturan...</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-lg bg-white outline outline-1 outline-gray-300">
            <div className="border-b border-slate-200 bg-slate-50 px-6 py-5 md:px-8">
              <ol
                className="grid grid-cols-5 gap-2"
                aria-label="Tahapan pengaturan galeri"
              >
                {["Folder", "Link Drive", "Kode", "Publish", "Validasi"].map(
                  (label, index) => (
                    <li
                      key={label}
                      className="flex flex-col items-center gap-2 text-center"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0c2b5e] text-xs font-bold text-white">
                        {index + 1}
                      </span>
                      <span className="hidden text-xs font-semibold text-[#0c2b5e] sm:block">
                        {label}
                      </span>
                    </li>
                  ),
                )}
              </ol>
            </div>

            <div className="divide-y divide-slate-200">
              <section className="p-6 md:p-8">
                <StepHeading
                  number={1}
                  title="Siapkan folder Google Drive"
                  description="Buat satu folder utama dengan nama bebas, lalu buat folder tahun di dalamnya."
                />

                <div className="mt-5 rounded-lg bg-slate-50 p-5 md:ml-13">
                  <div className="font-mono text-sm leading-7 text-slate-700">
                    <p>Galeri Sekolah/</p>
                    <p className="pl-5">├── 2026/</p>
                    <p className="pl-10 text-slate-500">
                      ├── foto-kegiatan.jpg
                    </p>
                    <p className="pl-5">├── 2025/</p>
                    <p className="pl-10 text-slate-500">└── foto-wisuda.jpg</p>
                  </div>
                  <p className="mt-4 text-xs leading-5 text-slate-500">
                    Nama folder utama boleh bebas. Gunakan format empat angka
                    untuk folder tahun, misalnya 2026, dan letakkan foto langsung
                    di dalam folder tahun. Tahun baru akan terbaca otomatis. Agar
                    foto dapat dilihat pengunjung website, bagikan folder utama
                    sebagai <strong>Anyone with the link</strong> dengan akses{" "}
                    <strong>Viewer</strong>.
                  </p>
                  <a
                    href="https://drive.google.com/drive/my-drive"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex text-sm font-bold text-[#0c2b5e] underline decoration-[#f6b800] decoration-2 underline-offset-4"
                  >
                    Buka Google Drive
                    <span className="sr-only"> di tab baru</span>
                  </a>
                </div>
              </section>

              <section className="p-6 md:p-8">
                <StepHeading
                  number={2}
                  title="Tempel link folder utama"
                  description="Salin URL folder dari browser. Sistem akan mengambil ID folder secara otomatis."
                />

                <div className="mt-5 md:ml-13">
                  <div className="rounded-lg bg-slate-50 p-4 text-xs leading-6 text-slate-600">
                    <p>Contoh link yang dapat digunakan:</p>
                    <p className="break-all font-mono text-[#0c2b5e]">
                      https://drive.google.com/drive/folders/1abcDEFghiJKLmnoPQR
                    </p>
                  </div>

                  <label
                    htmlFor="gdrive_link"
                    className="mb-2 mt-5 block text-sm font-semibold text-[#0c2b5e]"
                  >
                    Link Folder Google Drive
                  </label>
                  <input
                    type="url"
                    id="gdrive_link"
                    name="GDRIVE_LINK"
                    value={gdriveLink}
                    onChange={(e) => handleDriveLinkChange(e.target.value)}
                    className="form-control mt-2"
                    placeholder="https://drive.google.com/drive/folders/..."
                    autoComplete="off"
                    aria-describedby="gdrive-link-help"
                  />
                  <div id="gdrive-link-help" className="mt-2 text-xs">
                    {extractedFolderId ? (
                      <p className="break-all font-medium text-green-600">
                        ID folder berhasil dikenali:{" "}
                        <span className="font-mono">{extractedFolderId}</span>
                      </p>
                    ) : cleanGdriveLink ? (
                      <p className="font-medium text-red-500">
                        Link folder Google Drive belum valid.
                      </p>
                    ) : (
                      <p className="text-slate-500">
                        Tempel seluruh link folder; ID tidak perlu disalin
                        terpisah.
                      </p>
                    )}
                  </div>
                </div>
              </section>

              <section className="p-6 md:p-8">
                <StepHeading
                  number={3}
                  title="Salin kode Google Apps Script"
                  description="Kode otomatis berisi ID yang diekstrak dari link Google Drive pada langkah 2."
                />

                <div className="mt-5 md:ml-13">
                  <div className="overflow-hidden rounded-lg bg-[#0b1730]">
                    <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                      <span className="text-xs font-semibold text-slate-300">
                        Code.gs
                      </span>
                      <Button
                        type="button"
                        size="sm"
                        onClick={handleCopyCode}
                        disabled={!extractedFolderId}
                        className="min-h-8 px-4 py-1.5"
                      >
                        {copyStatus === "copied" ? "Tersalin" : "Salin Kode"}
                      </Button>
                    </div>
                    <pre className="max-h-96 overflow-auto p-4 text-xs leading-6 text-slate-200">
                      <code>{generatedCode}</code>
                    </pre>
                  </div>
                  {!extractedFolderId && (
                    <p className="mt-2 text-xs text-amber-600">
                      Masukkan link folder yang valid pada langkah 2 agar kode
                      siap disalin.
                    </p>
                  )}
                  {copyStatus === "error" && (
                    <p className="mt-2 text-xs font-medium text-red-500">
                      Kode belum dapat disalin otomatis. Blok kode lalu salin
                      secara manual.
                    </p>
                  )}
                  <p className="mt-4 text-sm leading-6 text-slate-500">
                    Buka Google Apps Script, pilih{" "}
                    <strong>New project</strong>, hapus kode bawaan pada file{" "}
                    <span className="font-mono">Code.gs</span>, lalu tempel kode
                    ini.
                  </p>
                  <a
                    href="https://script.google.com/home/projects/create"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex text-sm font-bold text-[#0c2b5e] underline decoration-[#f6b800] decoration-2 underline-offset-4"
                  >
                    Buat project Apps Script
                    <span className="sr-only"> di tab baru</span>
                  </a>
                </div>
              </section>

              <section className="p-6 md:p-8">
                <StepHeading
                  number={4}
                  title="Publish sebagai Web App"
                  description="Deploy kode agar website dapat membaca daftar folder tahun dan foto."
                />

                <ol className="mt-5 space-y-3 text-sm leading-6 text-slate-600 md:ml-13">
                  <li className="rounded-lg bg-slate-50 p-4">
                    <strong className="text-[#0c2b5e]">1.</strong> Klik{" "}
                    <strong>Deploy</strong> di kanan atas, lalu pilih{" "}
                    <strong>New deployment</strong>.
                  </li>
                  <li className="rounded-lg bg-slate-50 p-4">
                    <strong className="text-[#0c2b5e]">2.</strong> Klik ikon roda
                    gigi pada <strong>Select type</strong>, lalu pilih{" "}
                    <strong>Web app</strong>.
                  </li>
                  <li className="rounded-lg bg-slate-50 p-4">
                    <strong className="text-[#0c2b5e]">3.</strong> Atur{" "}
                    <strong>Execute as</strong> menjadi <strong>Me</strong> dan{" "}
                    <strong>Who has access</strong> menjadi{" "}
                    <strong>Anyone</strong>.
                  </li>
                  <li className="rounded-lg bg-slate-50 p-4">
                    <strong className="text-[#0c2b5e]">4.</strong> Klik{" "}
                    <strong>Deploy</strong>, izinkan akses Google Drive jika
                    diminta, lalu salin URL <strong>Web app</strong> yang
                    berakhiran <span className="font-mono">/exec</span>.
                  </li>
                </ol>

                <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-800 md:ml-13">
                  Kode menyediakan galeri pada route utama dan pemeriksaan
                  koneksi pada{" "}
                  <span className="font-mono">?route=validate</span>. Jika kode
                  diubah setelah publish, buka{" "}
                  <strong>Deploy → Manage deployments → Edit</strong>, pilih{" "}
                  <strong>New version</strong>, lalu deploy kembali.
                </p>
              </section>

              <section className="p-6 md:p-8">
                <StepHeading
                  number={5}
                  title="Validasi dan simpan koneksi"
                  description="Tempel URL deployment, uji kecocokannya dengan folder Drive, lalu simpan kedua link."
                />

                <form onSubmit={handleSubmit} className="mt-5 md:ml-13">
                  <label
                    htmlFor="script_gallery"
                    className="mb-2 block text-sm font-semibold text-[#0c2b5e]"
                  >
                    SCRIPT_GALLERY API URL
                  </label>
                  <p className="mb-3 text-xs text-slate-500">
                    Gunakan URL Web app, bukan URL project Apps Script.
                  </p>
                  <input
                    type="url"
                    id="script_gallery"
                    name="SCRIPT_GALLERY"
                    value={scriptGallery}
                    onChange={(e) =>
                      handleScriptGalleryChange(e.target.value)
                    }
                    className="form-control mt-2"
                    placeholder="https://script.google.com/macros/s/.../exec"
                    required
                  />

                  <div className="mt-5 rounded-lg bg-slate-50 p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm font-semibold text-[#0c2b5e]">
                          Tes koneksi galeri
                        </p>
                        <p className="mt-1 text-xs leading-5 text-slate-500">
                          Memeriksa identitas script, akses Drive, dan kecocokan
                          ID folder.
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleValidateConnection}
                        disabled={validationStatus === "loading"}
                        className="w-full sm:w-fit"
                      >
                        {validationStatus === "loading"
                          ? "Memeriksa..."
                          : "Tes Koneksi"}
                      </Button>
                    </div>

                    {validationMessage && (
                      <p
                        role="status"
                        className={`mt-3 text-xs font-medium ${validationStatus === "success"
                            ? "text-green-600"
                            : "text-red-500"
                          }`}
                      >
                        {validationMessage}
                      </p>
                    )}
                  </div>

                  {error && (
                    <p className="py-5 text-center text-sm font-medium text-red-500">
                      {error}
                    </p>
                  )}

                  {success && (
                    <p className="py-5 text-center text-sm font-medium text-green-600">
                      {success}
                    </p>
                  )}

                  <Button
                    type="submit"
                    disabled={isLoading}
                    fullWidth
                    size="lg"
                    className="mt-6"
                  >
                    {isLoading ? "Memproses..." : "Simpan Pengaturan Galeri"}
                  </Button>
                </form>
              </section>
            </div>
          </div>
        )}
      </PageSection>
    </section>
  );
}
