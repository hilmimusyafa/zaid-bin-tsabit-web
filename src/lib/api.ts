import type { BeritaItem } from "../types/berita.type";
import type { GalleryYear } from "../types/gallery";

/**
 * Pengganti server action (src/actions/*): nama fungsi, argumen, dan bentuk
 * hasil dipertahankan, hanya saja kini memanggil API di server/.
 */

export interface Session {
    userId: number;
    username: string;
}

// Bentuk hasil yang sama seperti server action sebelumnya.
export interface ActionResult {
    error?: string;
    success?: boolean;
}

export interface AdminUser {
    id: number;
    username: string;
    created_at: string;
}

export interface LinkSettings {
    linkBrosur: string;
    linkPendaftaran: string;
}

export interface GaleriSettings {
    gdriveLink: string;
    scriptGallery: string;
}

// Dipancarkan setelah link disimpan; layout memakai ini untuk memuat ulang
// link navbar & footer (pengganti revalidatePath('/')).
export const LINKS_UPDATED_EVENT = "zbt:links-updated";

async function request<T>(url: string, init: RequestInit = {}): Promise<T> {
    let response: Response;

    try {
        response = await fetch(url, {
            credentials: "same-origin",
            ...init,
        });
    } catch (error) {
        console.error(`API request failed: ${url}`, error);
        throw new Error("Tidak dapat terhubung ke server.");
    }

    try {
        return (await response.json()) as T;
    } catch {
        throw new Error("Respons server tidak valid.");
    }
}

function send<T>(method: "POST" | "PUT" | "DELETE", url: string, body?: unknown): Promise<T> {
    return request<T>(url, {
        method,
        headers: body === undefined ? undefined : { "Content-Type": "application/json" },
        body: body === undefined ? undefined : JSON.stringify(body),
    });
}

function formValues(formData: FormData) {
    return Object.fromEntries(formData.entries());
}

async function sendForm(method: "POST" | "PUT" | "DELETE", url: string, values?: object): Promise<ActionResult> {
    try {
        return await send<ActionResult>(method, url, values);
    } catch (error) {
        console.error(`API ${method} ${url} gagal:`, error);
        return { error: "Terjadi kesalahan pada server." };
    }
}

// ===== src/actions/auth.ts =====

export async function loginAction(formData: FormData): Promise<ActionResult> {
    // redirect('/admin') yang sebelumnya dilakukan server kini ditangani halaman login.
    return sendForm("POST", "/api/auth/login", formValues(formData));
}

export async function logoutAction(): Promise<ActionResult> {
    return sendForm("POST", "/api/auth/logout");
}

// ===== src/actions/users.ts =====

export async function checkSession(): Promise<Session | null> {
    try {
        return await request<Session | null>("/api/auth/session");
    } catch {
        return null;
    }
}

export async function getUsers(): Promise<AdminUser[]> {
    return request<AdminUser[]>("/api/users");
}

export async function getUserCount(): Promise<number> {
    return request<number>("/api/users/count");
}

export async function seedUser(): Promise<ActionResult> {
    return send<ActionResult>("POST", "/api/users/seed");
}

export async function addUser(formData: FormData): Promise<ActionResult> {
    return sendForm("POST", "/api/users", formValues(formData));
}

export async function editUser(formData: FormData): Promise<ActionResult> {
    const values = formValues(formData);
    const userId = encodeURIComponent(String(values.userId ?? ""));
    return sendForm("PUT", `/api/users/${userId}`, values);
}

export async function deleteUser(formData: FormData): Promise<ActionResult> {
    const userId = encodeURIComponent(String(formData.get("userId") ?? ""));
    return sendForm("DELETE", `/api/users/${userId}`);
}

// ===== src/actions/berita.ts =====

// GET: Semua berita (admin)
export async function getBeritaAll(): Promise<BeritaItem[]> {
    try {
        const data = await request<BeritaItem[] | ActionResult>("/api/berita/all");
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error("Error fetching berita:", error);
        return [];
    }
}

// GET: Berita published (publik) dengan limit
export async function getBeritaPublished(limit: number = 15): Promise<BeritaItem[]> {
    try {
        const data = await request<BeritaItem[] | ActionResult>(`/api/berita/published?limit=${limit}`);
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error("Error fetching published berita:", error);
        return [];
    }
}

// GET: Berita by slug (halaman detail)
export async function getBeritaBySlug(slug: string): Promise<BeritaItem | null> {
    try {
        const data = await request<unknown>(`/api/berita/${encodeURIComponent(slug)}`);
        if (data && typeof data === "object" && "id" in data) {
            return data as BeritaItem;
        }
        return null;
    } catch (error) {
        console.error("Error fetching berita by slug:", error);
        return null;
    }
}

// CREATE: Tambah berita baru
export async function addBerita(formData: FormData): Promise<ActionResult> {
    return sendForm("POST", "/api/berita", formValues(formData));
}

// UPDATE: Edit berita
export async function editBerita(formData: FormData): Promise<ActionResult> {
    const values = formValues(formData);
    const id = encodeURIComponent(String(values.beritaId ?? ""));
    return sendForm("PUT", `/api/berita/${id}`, values);
}

// DELETE: Hapus berita
export async function deleteBerita(formData: FormData): Promise<ActionResult> {
    const id = encodeURIComponent(String(formData.get("beritaId") ?? ""));
    return sendForm("DELETE", `/api/berita/${id}`);
}

// ===== src/actions/settings.ts =====

// GET: Ambil semua link settings (LINK_BROSUR dan LINK_PENDAFTARAN)
export async function getLinkSettings(): Promise<LinkSettings> {
    try {
        return await request<LinkSettings>("/api/settings/links");
    } catch (error) {
        console.error("Error fetching link settings:", error);
        return { linkBrosur: "", linkPendaftaran: "" };
    }
}

// SAVE: Simpan link settings dari form admin
export async function saveLinkSettingsAction(formData: FormData): Promise<ActionResult> {
    const result = await sendForm("POST", "/api/settings/links", formValues(formData));
    if (result.success) window.dispatchEvent(new Event(LINKS_UPDATED_EVENT));
    return result;
}

// GET: Ambil link folder Drive dan URL Apps Script galeri.
export async function getGaleriSettings(): Promise<GaleriSettings> {
    try {
        return await request<GaleriSettings>("/api/settings/gallery");
    } catch (error) {
        console.error("Error fetching galeri settings:", error);
        return { gdriveLink: "", scriptGallery: "" };
    }
}

// SAVE: Simpan setting galeri dari form admin
export async function saveGaleriSettingsAction(formData: FormData): Promise<ActionResult> {
    return sendForm("POST", "/api/settings/gallery", formValues(formData));
}

// ===== src/lib/gallery.ts =====

export async function getGallery(): Promise<GalleryYear[]> {
    try {
        return await request<GalleryYear[]>("/api/gallery");
    } catch (error) {
        console.error("Error in getGallery:", error);
        return [];
    }
}
