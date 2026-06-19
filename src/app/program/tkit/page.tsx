import type { Metadata } from "next";
import type { ReactNode } from "react";
import SubNavbar from "../../../components/subnavbar/subnavbar";

export const metadata: Metadata = {
    title: "Program TK IT | TK & Kober Zaid Bin Tsabit Bandung",
    description:
        "Program TK IT Zaid Bin Tsabit untuk anak usia 4-6 tahun melalui Kurikulum Merdeka, pembelajaran sentra, tahsin, tahfizh, literasi, numerasi, sains, seni, dan budaya.",
};

const curriculumElements = [
    {
        title: "Nilai Agama dan Budi Pekerti",
        description:
            "Hafalan surat, doa, hadits, Asmaul Husna, akidah, akhlak, dan fiqih.",
    },
    {
        title: "Jati Diri",
        description:
            "Identitas diri, budaya Sunda, Pancasila, kesadaran lingkungan, serta perkembangan sosial-emosional.",
    },
    {
        title: "Literasi, STEAM, dan Seni",
        description:
            "Stimulasi literasi, matematika, sains, teknologi, rekayasa, dan seni melalui kegiatan sentra, proyek, dan eksplorasi.",
    },
];

const themes = [
    ["Term 1", "About Me / Segalanya tentang Aku dan Lingkunganku"],
    ["Term 2", "Bandung Kotaku Penuh Cinta dan Budaya"],
    ["Term 3", "Alam Semesta Tanda Kebesaran Allah SWT"],
    ["Term 4", "Binatang Sahabat Ciptaan Allah"],
];

const featuredPrograms = [
    {
        title: "One Day One Ayat",
        description:
            "Pembiasaan hafalan Al-Qur'an secara bertahap untuk menumbuhkan kecintaan kepada Al-Qur'an.",
    },
    {
        title: "Tahsin dan Tahfizh",
        description:
            "Penguatan bacaan dan hafalan Al-Qur'an sesuai tahap perkembangan anak.",
    },
    {
        title: "Pembelajaran Sentra",
        description:
            "Sentra Agama, Persiapan, Bahan Alam & Sains, Seni & Motorik, Bermain Peran, dan Balok.",
    },
    {
        title: "Budaya Sunda",
        description:
            "Pengenalan angklung, permainan tradisional, membatik, makanan khas Sunda, dan kegiatan budaya.",
    },
    {
        title: "Outing Class",
        description:
            "Anak belajar langsung melalui pengalaman mengenal kota, budaya, alam, dan lingkungan.",
    },
    {
        title: "Pekan Sains",
        description:
            "Eksplorasi dan percobaan sederhana untuk menumbuhkan rasa ingin tahu serta kemampuan memecahkan masalah.",
    },
    {
        title: "Kemandirian dan Karakter",
        description:
            "Pembiasaan sopan santun, tanggung jawab, kerja sama, kepedulian, dan percaya diri.",
    },
    {
        title: "Kemitraan Orang Tua",
        description:
            "Kelas parenting, family gathering, guest teacher, dan komunikasi aktif antara sekolah dan keluarga.",
    },
];

const outcomes = [
    "Mencintai Allah SWT dan Al-Qur'an melalui hafalan Juz 30 minimal setengah juz, surat pilihan, dan ayat pilihan.",
    "Terbiasa berdoa, bersikap sopan, serta mengenal akhlak dan budi pekerti.",
    "Terbiasa melakukan pembiasaan ibadah seperti salat wajib dan salat Dhuha.",
    "Mandiri dalam aktivitas sehari-hari.",
    "Memiliki kemampuan sosial dan bahasa untuk berinteraksi.",
    "Mampu mengelola emosi sesuai tahap perkembangan.",
    "Mengembangkan kemampuan motorik kasar dan halus.",
    "Menunjukkan rasa ingin tahu, kreativitas, dan kemampuan memecahkan masalah sederhana.",
    "Mengenal literasi, numerasi, sains, teknologi sederhana, seni, dan budaya lokal.",
    "Siap melanjutkan ke jenjang SD atau MI melalui pengalaman belajar yang menyenangkan.",
];

const facilities = [
    ["Sentra Agama", "Penguatan nilai Islam, doa, hafalan, akhlak, dan pembiasaan ibadah."],
    ["Sentra Persiapan", "Literasi baca-tulis, numerasi, dan pengenalan teknologi sederhana."],
    ["Sentra Bahan Alam & Sains", "Eksplorasi alam, percobaan sederhana, dan pengembangan rasa ingin tahu."],
    ["Sentra Seni & Motorik", "Menggambar, menari, musik, serta keterampilan motorik halus dan kasar."],
    ["Sentra Bermain Peran", "Melatih bahasa, sosial-emosional, empati, dan kerja sama."],
    ["Sentra Balok", "Melatih kreativitas, konstruksi, koordinasi, dan pemecahan masalah."],
    ["Area Bermain", "Mendukung aktivitas fisik, sosial, dan eksplorasi."],
    ["Fasilitas Sanitasi", "Mendukung pembiasaan hidup bersih dan sehat."],
];

const requirements = [
    "Usia sekitar 4-5 tahun untuk TK A dan 5-6 tahun untuk TK B.",
    "Mengisi formulir pendaftaran.",
    "Menyerahkan fotokopi Akta Kelahiran.",
    "Menyerahkan fotokopi Kartu Keluarga.",
    "Menyerahkan fotokopi KTP orang tua atau wali.",
    "Menyerahkan pas foto anak.",
    "Menyerahkan kartu imunisasi atau buku kesehatan anak jika diperlukan.",
    "Mengikuti observasi awal atau asesmen kesiapan anak.",
    "Melengkapi administrasi sesuai ketentuan sekolah.",
];

function SectionContainer({
    children,
    className = "",
    id,
}: Readonly<{
    children: ReactNode;
    className?: string;
    id?: string;
}>) {
    return (
        <section id={id} className={`px-6 md:px-16 lg:px-24 xl:px-36 ${className}`}>
            <div>{children}</div>
        </section>
    );
}

export default function TKPage() {
    return (
        <section className="w-full overflow-hidden bg-[var(--background)] font-sans">
            <div className="relative flex min-h-[230px] items-end bg-neutral-300 px-6 pb-9 md:min-h-[270px] md:px-16 md:pb-11 lg:px-24 xl:px-36">
                <div className="absolute inset-0 bg-gradient-to-b from-neutral-200 via-neutral-400 to-black/85" />
                <div className="relative z-10 mx-auto w-full">
                    <h1 className="text-3xl font-bold text-white md:text-4xl">
                        Program Kami
                    </h1>
                </div>
            </div>

            <SubNavbar section="program" ariaLabel="Navigasi Program" />
            
            <SectionContainer
                id="tkit"
                className="bg-[var(--background)] pb-24 pt-14 md:pb-32 md:pt-16"
            >
                <h2 className="text-2xl font-bold text-[var(--foreground)] md:text-3xl">
                    Taman Kanak-Kanak Islam Terpadu
                </h2>

                <p className="mt-8 max-w-5xl text-justify text-sm leading-7 text-slate-700 md:text-[15px]">
                    Program TK IT Zaid Bin Tsabit terdiri dari Kelompok A dan
                    Kelompok B untuk mendukung tumbuh kembang anak usia 4-6
                    tahun secara holistik. Pembelajaran Islami, bermain
                    bermakna, kegiatan sentra, dan pengalaman belajar yang
                    menyenangkan dipadukan dengan penguatan karakter, literasi,
                    numerasi, sains sederhana, seni, motorik, serta budaya
                    lokal untuk membentuk generasi Qur&apos;ani yang kreatif,
                    mandiri, tangguh, dan berakhlakul karimah.
                </p>

                <div className="mt-16">
                    <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                        Kurikulum TK
                    </h3>
                    <p className="mt-5 max-w-5xl text-justify text-sm leading-7 text-slate-700 md:text-[15px]">
                        Kurikulum mengacu pada Kurikulum Merdeka, Kurikulum Khas
                        Zaid, dan pendekatan pembelajaran mendalam. Proses
                        belajar berpusat pada anak, berbasis bermain, tematik
                        integratif, dan mendukung transisi PAUD ke SD yang
                        menyenangkan.
                    </p>
                    <div className="mt-7 grid gap-5 md:grid-cols-3">
                        {curriculumElements.map((element) => (
                            <article
                                key={element.title}
                                className="rounded-2xl bg-[var(--foreground)] p-7 text-white"
                            >
                                <h4 className="font-bold text-[var(--accent)]">
                                    {element.title}
                                </h4>
                                <p className="mt-3 text-sm leading-6 text-white/80">
                                    {element.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="mt-16 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
                    <div>
                        <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                            Tema Besar Pembelajaran
                        </h3>
                        <p className="mt-4 text-sm leading-7 text-slate-600">
                            Tema dapat disesuaikan dengan minat anak dan hasil
                            evaluasi pembelajaran.
                        </p>
                    </div>
                    <div className="overflow-hidden rounded-2xl border border-slate-200">
                        {themes.map(([term, theme]) => (
                            <div
                                key={term}
                                className="grid gap-2 border-b border-slate-200 bg-white p-5 last:border-0 sm:grid-cols-[100px_1fr]"
                            >
                                <p className="font-bold text-[var(--foreground)]">
                                    {term}
                                </p>
                                <p className="text-sm leading-6 text-slate-600">
                                    {theme}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-16">
                    <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                        Program Unggulan
                    </h3>
                    <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                        {featuredPrograms.map((program) => (
                            <article
                                key={program.title}
                                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                            >
                                <h4 className="font-bold text-[var(--foreground)]">
                                    {program.title}
                                </h4>
                                <p className="mt-3 text-sm leading-6 text-slate-600">
                                    {program.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="mt-16 rounded-2xl bg-slate-50 p-7 md:p-10">
                    <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                        Capaian Pembelajaran
                    </h3>
                    <ul className="mt-7 grid gap-x-10 gap-y-4 md:grid-cols-2">
                        {outcomes.map((outcome) => (
                            <li
                                key={outcome}
                                className="flex gap-3 text-sm leading-7 text-slate-700"
                            >
                                <span
                                    aria-hidden="true"
                                    className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]"
                                />
                                <span>{outcome}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mt-16">
                    <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                        Fasilitas Spesifik TK
                    </h3>
                    <div className="mt-7 grid gap-5 md:grid-cols-2">
                        {facilities.map(([title, description]) => (
                            <article
                                key={title}
                                className="rounded-2xl border border-slate-200 bg-white p-6"
                            >
                                <h4 className="font-bold text-[var(--foreground)]">
                                    {title}
                                </h4>
                                <p className="mt-3 text-sm leading-6 text-slate-600">
                                    {description}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>

                <div className="mt-16 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                    <article className="rounded-2xl bg-[var(--foreground)] p-7 text-white md:p-9">
                        <h3 className="text-xl font-bold md:text-2xl">
                            Jadwal Pembelajaran
                        </h3>
                        <div className="mt-6 space-y-6 text-sm leading-7 text-white/85">
                            <div>
                                <p className="font-bold text-[var(--accent)]">
                                    TK A
                                </p>
                                <p>Senin-Kamis: 08.00-12.30</p>
                                <p>Jumat: 07.30-10.15</p>
                            </div>
                            <div>
                                <p className="font-bold text-[var(--accent)]">
                                    TK B
                                </p>
                                <p>Senin-Kamis: 08.00-13.00</p>
                                <p>Jumat: 07.30-10.30</p>
                            </div>
                        </div>
                    </article>

                    <div>
                        <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                            Syarat Pendaftaran
                        </h3>
                        <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                            {requirements.map((requirement) => (
                                <li
                                    key={requirement}
                                    className="flex gap-3 text-sm leading-6 text-slate-700"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]"
                                    />
                                    <span>{requirement}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-6 text-xs leading-5 text-slate-500">
                            Persyaratan dapat berubah mengikuti kebijakan resmi
                            sekolah pada periode pendaftaran berjalan.
                        </p>
                    </div>
                </div>
            </SectionContainer>
        </section>
    );
}
