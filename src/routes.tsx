import { lazy } from "react";
import type { ComponentType } from "react";
import { matchPath } from "react-router-dom";

interface PageLoader {
    (): Promise<{ default: ComponentType }>;
}

function page(path: string, load: PageLoader) {
    return { path, load, Component: lazy(load) };
}

// Pengganti `redirect()` dan `window.location.replace()` pada halaman indeks
// sebelumnya (tentang-kami, program, jelajahi-kami, kabar).
export const redirectRoutes: Record<string, string> = {
    "/tentang-kami": "/tentang-kami/yayasan",
    "/program": "/program/kober",
    "/jelajahi-kami": "/jelajahi-kami/kurikulum",
    "/kabar": "/kabar/berita",
};

// Setiap halaman di-split per rute, sama seperti code-splitting per halaman
// di Next.js.
export const pageRoutes = [
    page("/", () => import("./pages/home/page")),
    page("/tentang-kami/yayasan", () => import("./pages/tentang-kami/yayasan/page")),
    page("/tentang-kami/visi-misi", () => import("./pages/tentang-kami/visi-misi/page")),
    page("/tentang-kami/alumni-sebaran", () => import("./pages/tentang-kami/alumni-sebaran/page")),
    page("/tentang-kami/success-story", () => import("./pages/tentang-kami/success-story/page")),
    page("/tentang-kami/tenaga-pengajar", () => import("./pages/tentang-kami/tenaga-pengajar/page")),
    page("/tentang-kami/testimoni", () => import("./pages/tentang-kami/testimoni/page")),
    page("/program/kober", () => import("./pages/program/kober/page")),
    page("/program/tkit", () => import("./pages/program/tkit/page")),
    page("/jelajahi-kami/kurikulum", () => import("./pages/jelajahi-kami/kurikulum/page")),
    page("/jelajahi-kami/jadwal", () => import("./pages/jelajahi-kami/jadwal/page")),
    page("/jelajahi-kami/ekstrakurikuler", () => import("./pages/jelajahi-kami/ekstrakurikuler/page")),
    page("/jelajahi-kami/fasilitas", () => import("./pages/jelajahi-kami/fasilitas/page")),
    page("/kabar/berita", () => import("./pages/kabar/berita/page")),
    page("/kabar/berita/:slug", () => import("./pages/kabar/berita/detail/page")),
    page("/kabar/galeri", () => import("./pages/kabar/galeri/page")),
    page("/auth/login", () => import("./pages/auth/login/page")),
    page("/coming-soon/:itemName", () => import("./pages/ComingSoonPage")),
];

export const adminPageRoutes = [
    page("/admin/berita", () => import("./pages/admin/berita/page")),
    page("/admin/galeri", () => import("./pages/admin/galeri/page")),
    page("/admin/link", () => import("./pages/admin/link/page")),
    page("/admin/akses", () => import("./pages/admin/akses/page")),
];

const allRoutes = [...pageRoutes, ...adminPageRoutes];

// Path yang bukan rute halaman (contoh: /admin/*, /auth/login) tetap dikenali
// aplikasi dan memakai judul default; selain itu adalah halaman 404.
const knownPrefixes = ["/admin"];

export function isKnownRoute(pathname: string): boolean {
    return (
        pathname in redirectRoutes ||
        knownPrefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)) ||
        allRoutes.some((route) => Boolean(matchPath(route.path, pathname)))
    );
}

// Memuat chunk halaman tujuan lebih awal (dipakai oleh <Link> saat hover/fokus
// dan saat aplikasi pertama kali dibuka).
export function prefetchPage(pathname: string): void {
    const target = redirectRoutes[pathname] ?? pathname;
    allRoutes.find((route) => matchPath(route.path, target))?.load();
}
