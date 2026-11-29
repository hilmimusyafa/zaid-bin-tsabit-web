// Nilai default dari `metadata` pada src/app/layout.tsx sebelumnya
// (sama dengan yang ditulis di index.html).
export const SITE_TITLE = "TK & Kober Zaid Bin Tsabit Bandung";
export const SITE_DESCRIPTION =
    "TK & Kober Zaid Bin Tsabit Bandung adalah lembaga pendidikan anak usia dini yang berkomitmen untuk memberikan pendidikan berkualitas dan lingkungan yang aman bagi anak-anak. Kami menyediakan program pembelajaran yang menyenangkan dan interaktif untuk membantu perkembangan anak secara optimal.";

export interface DocumentMeta {
    title: string;
    description: string;
}

// Judul halaman detail berita yang tidak ditemukan (dari generateMetadata sebelumnya).
export const BERITA_NOT_FOUND_TITLE = `Berita Tidak Ditemukan | ${SITE_TITLE}`;

// Dipindahkan dari `export const metadata` di tiap halaman.
export const DEFAULT_META: DocumentMeta = {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
};

export const routeMeta: Record<string, DocumentMeta> = {
    "/tentang-kami/yayasan": {
        title: "Tentang Kami | KOBER & TK IT Zaid bin Tsabit",
        description:
            "Deskripsi dan sejarah KOBER & TK IT Zaid bin Tsabit di Bojongsoang, Kabupaten Bandung.",
    },
    "/tentang-kami/visi-misi": {
        title: "Visi, Misi & Core Values | KOBER & TK IT Zaid bin Tsabit",
        description: "Visi, misi, core values, dan tagline KOBER & TK IT Zaid bin Tsabit.",
    },
    "/tentang-kami/alumni-sebaran": {
        title: "Alumni & Sebaran | KOBER & TK IT Zaid bin Tsabit",
        description:
            "Informasi alumni dan sebaran lulusan Kelompok B TK IT Zaid bin Tsabit.",
    },
    "/tentang-kami/success-story": {
        title: "Success Story | KOBER & TK IT Zaid bin Tsabit",
        description: "Kisah dan prestasi alumni TK IT Zaid bin Tsabit.",
    },
    "/tentang-kami/tenaga-pengajar": {
        title: "Guru & Staff | KOBER & TK IT Zaid bin Tsabit",
        description: "Guru dan staff KOBER & TK IT Zaid bin Tsabit.",
    },
    "/tentang-kami/testimoni": {
        title: "Testimoni | KOBER & TK IT Zaid bin Tsabit",
        description:
            "Testimoni dan kesan Ayah & Bunda wali murid KOBER & TK IT Zaid bin Tsabit.",
    },
    "/program/kober": {
        title: "Program KOBER | KOBER & TK IT Zaid bin Tsabit",
        description:
            "Deskripsi, aktivitas, capaian, jadwal, fasilitas, dan syarat pendaftaran Program KOBER Zaid bin Tsabit.",
    },
    "/program/tkit": {
        title: "Program TK | KOBER & TK IT Zaid bin Tsabit",
        description:
            "Deskripsi, kurikulum, program unggulan, kegiatan, capaian, fasilitas, dan syarat pendaftaran TK IT Zaid bin Tsabit.",
    },
    "/jelajahi-kami/kurikulum": {
        title: "Kurikulum | KOBER & TK IT Zaid bin Tsabit",
        description: "Kurikulum KOBER & TK IT Zaid bin Tsabit.",
    },
    "/jelajahi-kami/jadwal": {
        title: "Jadwal | KOBER & TK IT Zaid bin Tsabit",
        description: "Jadwal pembelajaran KOBER, TK A, dan TK B Zaid bin Tsabit.",
    },
    "/jelajahi-kami/ekstrakurikuler": {
        title: "Ekstrakurikuler | KOBER & TK IT Zaid bin Tsabit",
        description:
            "Jadwal dan prestasi ekstrakurikuler KOBER & TK IT Zaid bin Tsabit.",
    },
    "/jelajahi-kami/fasilitas": {
        title: "Fasilitas | KOBER & TK IT Zaid Bin Tsabit Bandung",
        description:
            "Fasilitas belajar, sentra pembelajaran, kolam renang, area bermain, dan sarana pendukung di KOBER & TK IT Zaid Bin Tsabit Bandung.",
    },
    "/kabar/berita": {
        title: "Berita | TK & Kober Zaid Bin Tsabit Bandung",
        description:
            "Informasi dan berita terbaru seputar kegiatan pendidikan anak usia dini di TK & Kober Zaid Bin Tsabit Bandung.",
    },
    "/kabar/galeri": {
        title: "Galeri | TK & Kober Zaid Bin Tsabit Bandung",
        description:
            "Galeri foto dan video kegiatan di TK & Kober Zaid Bin Tsabit Bandung.",
    },
};
