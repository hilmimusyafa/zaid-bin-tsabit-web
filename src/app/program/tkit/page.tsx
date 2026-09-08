import type { Metadata } from "next";
import Image from "next/image";
import SubNavbar from "../../../components/subnavbar/subnavbar";
import { PageHero, PageSection } from "../../../components/layout/page-layout";
import { SectionTitle } from "../../../components/section-title/section-title";
import DotList from "../../../components/list/dot-list";
import DetailTable from "../../../components/list/detail-table";
import FeatureCard from "../../../components/cards/feature-card";
import FeatureGrid from "../../../components/cards/feature-grid";
import ScheduleCard from "../../../components/cards/schedule-card";
import GradientBanner from "../../../components/layout/gradient-banner";

export const metadata: Metadata = {
    title: "Program TK | KOBER & TK IT Zaid bin Tsabit",
    description:
        "Deskripsi, kurikulum, program unggulan, kegiatan, capaian, fasilitas, dan syarat pendaftaran TK IT Zaid bin Tsabit.",
};

const featuredPrograms = [
    {
        title: "One Day One Ayat",
        description:
            "Pembiasaan hafalan Al-Qur’an secara bertahap untuk menumbuhkan kecintaan kepada Al-Qur’an.",
        image: "/modules/raw/teach.webp",
    },
    {
        title: "Tahsin dan Tahfizh",
        description:
            "Penguatan bacaan dan hafalan Al-Qur’an sesuai tahap perkembangan anak.",
        image: "/modules/raw/learning.webp",
    },
    {
        title: "Pembelajaran Sentra",
        description:
            "Sentra Agama, Sentra Persiapan, Sentra Bahan Alam & Sains, Sentra Seni & Motorik, Sentra Bermain Peran, dan Sentra Balok.",
        image: "/modules/raw/tkit.webp",
    },
    {
        title: "Budaya Sunda",
        description:
            "Pengenalan angklung, permainan tradisional, membatik, makanan khas Sunda, dan kegiatan budaya.",
        image: "/modules/raw/music.webp",
    },
    {
        title: "Outing Class",
        description:
            "Anak belajar langsung melalui pengalaman di luar kelas, seperti mengenal Kota Bandung, budaya, alam, dan lingkungan.",
        image: "/modules/raw/swim.webp",
    },
    {
        title: "Pekan Sains",
        description:
            "Eksplorasi percobaan sederhana untuk menumbuhkan rasa ingin tahu.",
        image: "/modules/raw/science.webp",
    },
    {
        title: "Program Kemandirian & Karakter",
        description:
            "Pembiasaan sopan santun, tanggung jawab, kerja sama, peduli, dan percaya diri.",
        image: "/modules/raw/computer.webp",
    },
    {
        title: "Ekstrakurikuler",
        description: "Berbagai kegiatan ekstrakurikuler yang mendukung perkembangan anak seperti Angklung, Futsal, Tari Tradisional, TTQ, dan Art (Menggambar & Mewarnai).",
        image: "/modules/raw/extracurricular.webp",
    },
    {
        title: "Parenting & Kemitraan",
        description:
            "Kelas parenting, family gathering, guest teacher dari orang tua, dan komunikasi sekolah-keluarga.",
        image: "/modules/raw/hands.webp",
    },
];

const curriculumElements = [
    {
        title: "Nilai Agama dan Budi Pekerti",
        description:
            "Hafalan surat, doa, hadits, Asmaul Husna, akidah, akhlak, dan fiqih.",
    },
    {
        title: "Jati Diri",
        description:
            "Identitas diri, budaya Sunda, Pancasila, kesadaran lingkungan, dan sosial-emosional.",
    },
    {
        title: "Literasi, Matematika, Sains, & Seni",
        description:
            "Stimulasi melalui kegiatan sentra, proyek, eksplorasi, seni, dan teknologi sederhana.",
    },
];

const themes: [string, string][] = [
    ["Term 1", "About Me / Segalanya tentang Aku dan Lingkunganku"],
    ["Term 2", "Bandung Kotaku Penuh Cinta dan Budaya"],
    ["Term 3", "Alam Semesta Tanda Kebesaran Allah SWT"],
    ["Term 4", "Binatang Sahabat Ciptaan Allah"],
];

const facilitiesList = [
    "Sentra Agama (Penguatan nilai Islam, doa, hafalan, & ibadah).",
    "Sentra Persiapan (Literasi, numerasi, & pengenalan IT).",
    "Sentra Bahan Alam & Sains (Eksplorasi & percobaan sederhana).",
    "Sentra Seni & Motorik (Menggambar, menari, musik, motorik).",
    "Sentra Bermain Peran (Bahasa, sosial-emosional, & kerja sama).",
    "Sentra Balok (Kreativitas, konstruksi, & pemecahan masalah).",
    "Area bermain indoor & outdoor ramah anak.",
    "Fasilitas sanitasi bersih & higienis.",
    "Pendampingan guru & pendamping berpengalaman.",
];

const requirements = [
    "Usia TK A: Sekitar 4–5 tahun | TK B: Sekitar 5–6 tahun.",
    "Mengisi formulir pendaftaran.",
    "Fotokopi Akta Kelahiran.",
    "Fotokopi Kartu Keluarga.",
    "Fotokopi KTP orang tua/wali.",
    "Pas foto anak.",
    "Fotokopi kartu imunisasi/buku kesehatan anak.",
    "Mengikuti observasi awal atau asesmen kesiapan anak.",
    "Melengkapi administrasi sesuai ketentuan sekolah.",
];

const outcomes = [
    "Memiliki kecintaan kepada Allah SWT & Al-Qur’an (Hafalan Juz 30 min. setengah juz, Surat Pilihan An-Naba, Al-Mulk).",
    "Terbiasa berdoa dan berperilaku sopan santun.",
    "Mengenal nilai agama, akhlak, dan budi pekerti melalui pembiasaan Sholat Wajib & Dhuha.",
    "Mandiri dalam aktivitas sehari-hari.",
    "Memiliki kemampuan sosial dan bahasa untuk berinteraksi.",
    "Mampu mengelola emosi sesuai tahap perkembangan.",
    "Mengembangkan motorik kasar dan halus secara optimal.",
    "Menunjukkan rasa ingin tahu, kreativitas, dan pemecahan masalah sederhana.",
    "Mengenal literasi, numerasi, sains, teknologi sederhana, seni, dan budaya lokal.",
    "Siap melanjutkan ke jenjang SD/MI dengan pengalaman belajar yang menyenangkan.",
];

const tkSchedule: [string, string][] = [
    ["TK A", "Senin - Kamis (08.00 - 12.30)\nJumat (07.30 - 10.15)"],
    ["TK B", "Senin - Kamis (08.00 - 13.00)\nJumat (07.30 - 10.30)"],
];

const dailyFlow: [string, string][] = [
    [
        "Kegiatan Awal",
        "Penyambutan, doa, lagu nasional, diskusi ringan (Circle Time).",
    ],
    [
        "Kegiatan Inti",
        "Kegiatan tematik, main peran, eksperimen, proyek mini, dan kegiatan sentra.",
    ],
    [
        "Kegiatan Penutup",
        "Refleksi, apresiasi, evaluasi ringan, dan doa pulang.",
    ],
];

export default function TKPage() {
    return (
        <section className="w-full overflow-hidden bg-[var(--background)] font-sans">
            <PageHero title="Program" image="/modules/raw/read.webp" />

            <SubNavbar section="program" ariaLabel="Navigasi Program" />

            <PageSection
                id="tk"
                className="bg-white"
                spacing="editorial"
            >
                <SectionTitle>Taman Kanak-Kanak (TK)</SectionTitle>

                <div className="mt-10 grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
                    <div>
                        <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                            Deskripsi TK
                        </h3>
                        <div className="mt-7 space-y-7 text-justify text-sm leading-7 text-slate-700 md:text-[15px]">
                            <p>
                                Program TK IT Zaid bin Tsabit terdiri dari Kelompok A
                                dan Kelompok B yang dirancang khusus untuk mendampingi tumbuh
                                kembang anak usia 4–6 tahun pada masa usia emas (golden age).
                                Kami menghadirkan suasana belajar yang hangat, aman, dan penuh
                                kasih sayang agar setiap anak merasa nyaman serta bersemangat
                                dalam mengeksplorasi potensi dirinya.
                            </p>
                            <p>
                                Melalui pendekatan pembelajaran berbasis sentra (Beyond Centers and
                                Circle Time) serta bermain yang bermakna, anak diajak belajar secara
                                aktif. Seluruh kegiatan terintegrasi untuk mengstimulasi aspek
                                keagamaan, kemampuan berbahasa, kognitif, sosial-emosional,
                                hingga perkembangan fisik-motorik secara seimbang dan holistik.
                            </p>
                            <p>
                                Selain stimulasi kreativitas dan kesiapan dasar menuju jenjang
                                sekolah dasar (SD), kami menanamkan pembiasaan nilai-nilai Al-Qur'an,
                                adab harian, serta kecintaan pada budaya lokal sejak dini guna
                                membentuk generasi Qur’ani yang kreatif, mandiri, tangguh, dan
                                berakhlakul karimah.
                            </p>
                        </div>
                    </div>

                    <div className="relative min-h-[340px] overflow-hidden rounded-2xl bg-slate-200 shadow-lg sm:min-h-[460px]">
                        <Image
                            src="/modules/raw/tkit.webp"
                            alt="Kegiatan Program TK"
                            fill
                            sizes="(min-width: 1024px) 54vw, 100vw"
                            className="object-cover"
                        />
                    </div>
                </div>
            </PageSection>

            <PageSection className="bg-[var(--foreground)]" spacing="editorial">
                <FeatureGrid
                    title="Program Unggulan TK"
                    titleClassName="text-[var(--background)]"
                    items={featuredPrograms}
                    variant="image"
                    scrollable
                    noBorder
                />

                <h3 className="mt-12 text-2xl font-bold text-[var(--background)]">
                    Kurikulum &amp; Elemen Capaian Pembelajaran
                </h3>

                <p className="mt-3 text-[var(--background)] text-justify text-sm leading-7 md:text-[15px]">
                    Kurikulum TK IT Zaid bin Tsabit mengacu pada Kurikulum
                    Merdeka, Kurikulum Khas Zaid, dan pendekatan Deep Learning.
                    Pembelajaran berpusat pada anak, berbasis bermain, tematik
                    integratif, dan mendukung transisi PAUD ke SD yang
                    menyenangkan.
                </p>

                <div className="mt-5 grid gap-5 md:grid-cols-3">
                    {curriculumElements.map((element, index) => (
                        <FeatureCard
                            key={element.title}
                            title={element.title}
                            description={element.description}
                            index={index}
                        />
                    ))}
                </div>

                <h3 className="mt-12 text-2xl font-bold text-[var(--background)]">
                    Tema Besar Pembelajaran
                </h3>
                <DetailTable items={themes} gridColsClass="sm:grid-cols-[100px_1fr]" />
            </PageSection>

            <PageSection className="" spacing="editorial">
                <div className="grid gap-6 lg:grid-cols-2">
                    <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm md:p-10">
                        <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                            Fasilitas TK
                        </h3>
                        <div className="mt-7">
                            <DotList items={facilitiesList} />
                        </div>
                    </article>

                    <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm md:p-10">
                        <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                            Syarat Pendaftaran TK
                        </h3>
                        <p className="mt-5 text-sm leading-7 text-slate-700">
                            Persyaratan umum pendaftaran peserta didik baru:
                        </p>
                        <div className="mt-5">
                            <DotList items={requirements} />
                        </div>
                    </article>
                </div>
            </PageSection>

            <GradientBanner
                imageSrc="/modules/raw/active.webp"
                imageAlt="Pembelajaran siswa TK"
                imageHeightClass="h-[300px] sm:h-[400px] lg:h-[520px]"
                containerClassName="lg:grid-cols-[0.92fr_1.08fr] lg:gap-16"
            >
                <article className="rounded-2xl bg-white p-7 shadow-lg md:p-10">
                    <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                        Capaian TK
                    </h3>
                    <p className="mt-5 text-sm leading-7 text-slate-700">
                        Capaian yang diharapkan:
                    </p>
                    <div className="mt-5">
                        <DotList items={outcomes} />
                    </div>
                </article>
            </GradientBanner>

            <PageSection className="bg-white" spacing="editorial">
                <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                    Jadwal TK
                </h3>
                <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-700 md:text-[15px]">
                    Jadwal kegiatan pembelajaran TK IT Zaid bin Tsabit disesuaikan dengan kalender pendidikan dan kelompok usia.
                </p>
                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <ScheduleCard title="TK IT Zaid bin Tsabit" slots={tkSchedule} />
                </div>

                <h4 className="mt-10 text-lg font-bold text-[var(--foreground)]">
                    Contoh alur kegiatan harian TK:
                </h4>
                <DetailTable items={dailyFlow} />
            </PageSection>
        </section>
    );
}
