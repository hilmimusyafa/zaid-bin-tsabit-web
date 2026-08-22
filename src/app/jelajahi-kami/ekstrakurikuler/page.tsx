import type { Metadata } from "next";
import SubNavbar from "../../../components/subnavbar/subnavbar";
import { PageHero, PageSection } from "../../../components/layout/page-layout";
import { SectionTitle } from "../../../components/section-title/section-title";
import { BodyText } from "../../../components/static-default/bodytext";
import FeatureGrid, { type FeatureItem } from "../../../components/cards/feature-grid";

export const metadata: Metadata = {
    title: "Ekstrakurikuler | KOBER & TK IT Zaid bin Tsabit",
    description:
        "Jadwal dan prestasi ekstrakurikuler KOBER & TK IT Zaid bin Tsabit.",
};

const extracurriculars: FeatureItem[] = [
    {
        title: "Angklung",
        description: "Senin 08.00–09.00 WIB",
        image: "/modules/raw/angklung.webp",
    },
    {
        title: "Drumband",
        description: "Senin 12.30–13.30 WIB",
        image: "/modules/raw/extracurricular.webp",
    },
    {
        title: "Futsal",
        description: "Kamis 15.00–17.00 WIB",
        image: "/modules/raw/healthy.webp",
    },
    {
        title: "Tari Tradisional",
        description: "Jumat 10.30–11.30 WIB",
        image: "/modules/raw/playful.webp",
    },
    {
        title: "Tahsin & Tahfizh",
        description: "Mulai tahun ajaran 2026/2027",
        badgeText: "Coming Soon",
        image: "/modules/raw/islamic.webp",
    },
];

const achievements = [
    {
        title: "Angklung",
        items: [
            "Juara 3 tingkat Nasional Labamboos UPI 2024",
            "Juara 1 Lab Fest se-Bandung Raya UPI 2025",
            "Juara 1 tingkat Provinsi di Pramesti Gita Dago 2026",
            "Juara 3 Liter Angklung 2 RRI Kota Bandung 2026",
            "Juara 1 Tingkat Nasional Labamboos UPI 2026",
        ],
    },
    {
        title: "Tari Tradisional",
        items: [
            "Juara 2 Kelas TK Divisi Pra Mandiri Pemula Tahun 2026 bersama Drumband",
        ],
    },
    {
        title: "Futsal",
        items: [
            "Juara 1 se-Kota Bandung di SD BPI th. 2025",
            "Juara 1 Lab Fest se-Bandung Raya di UPI th. 2025",
            "Juara 1 (Team A) & Juara 3 (Team B) YOKOSO 2025 se-Kabupaten Bandung di Inspiratif",
            "Juara 3 Bee Cup se-Bandung Raya 2025",
            "Juara 1 Alpofest Futsal se-Bandung Raya di SD Al Azhar 2025",
            "Juara 1 Umair Futsal tingkat TK di Yogya Bojongsoang 2026",
        ],
    },
    {
        title: "Drumband",
        items: [
            "Juara 2 Kelas TK Divisi Pra Mandiri Pemula Tahun 2026 bersama ekskul Tari",
        ],
    },
];

export default function EkstrakurikulerPage() {
    return (
        <section className="w-full overflow-hidden bg-[var(--background)] font-sans">
            <PageHero title="Jelajahi Kami" image="/modules/raw/angklung.webp" />

            <SubNavbar
                section="jelajahi-kami"
                ariaLabel="Navigasi Jelajahi Kami"
            />

            <PageSection
                id="ekstrakurikuler"
                className="bg-white"
                spacing="editorial"
            >
                <SectionTitle>Ekstrakurikuler</SectionTitle>

                <div className="mt-9 grid gap-7 lg:grid-cols-2 lg:gap-x-16">
                    <BodyText>
                        Kegiatan ekstrakurikuler di KOBER &amp; TK IT Zaid bin Tsabit dirancang
                        untuk mendukung pengembangan minat, bakat, serta potensi kecerdasan anak
                        sejak usia dini. Melalui beragam pilihan kegiatan yang menyenangkan dan terarah,
                        peserta didik diajak untuk mengeksplorasi kreativitas serta keberanian dalam suasana yang Islami.
                    </BodyText>
                    <BodyText>
                        Selain mengasah keterampilan fisik dan seni, program ekstrakurikuler ini bertujuan
                        membina rasa percaya diri, kedisiplinan, serta semangat kerja sama antar sesama teman.
                        Setiap kegiatan didampingi oleh pelatih dan pembimbing yang berpengalaman di bidangnya.
                    </BodyText>
                </div>

                <div className="mt-8">
                    <FeatureGrid
                        items={extracurriculars}
                        variant="image"
                        scrollable
                        noBorder={false}
                    />
                </div>
                <p className="mt-5 text-sm leading-7 text-slate-700">
                    Jadwal ekstrakurikuler ini tercantum dalam KSP TK IT Zaid
                    bin Tsabit.
                </p>
            </PageSection>

            <PageSection className="bg-[var(--foreground)]" spacing="editorial">
                <h3 className="text-xl font-bold text-[var(--background)] md:text-2xl">
                    Prestasi Ekstrakurikuler
                </h3>
                <div className="mt-7 grid gap-5 lg:grid-cols-2">
                    {achievements.map((achievement) => (
                        <article
                            key={achievement.title}
                            className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:shadow-md"
                        >
                            <h4 className="text-lg font-bold text-[var(--foreground)]">
                                {achievement.title}
                            </h4>
                            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-700">
                                {achievement.items.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            </PageSection>

            <PageSection className="bg-white" spacing="editorial">
                <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                    Prestasi Lainnya
                </h3>
                <div className="mt-7 grid gap-5 lg:grid-cols-2">
                    <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:shadow-md">
                        <h4 className="text-lg font-bold text-[var(--foreground)]">
                            Guru
                        </h4>
                        <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-700">
                            <li>Guru Berprestasi Se-Kabupaten Bandung 2019</li>
                            <li>
                                Kepala Sekolah Berprestasi Se-Kabupaten Bandung
                                tahun 2020
                            </li>
                        </ul>
                    </article>

                    <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:shadow-md">
                        <h4 className="text-lg font-bold text-[var(--foreground)]">
                            Siswa
                        </h4>
                        <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-7 text-slate-700">
                            <li>
                                Juara 3 Tingkat Nasional Fashion Show Omah Laweyan
                                Solo
                            </li>
                            <li>
                                Tahfizh: Juara 2 Tingkat Kabupaten di Inspiratif
                            </li>
                            <li>
                                Membatik: Juara 1 tingkat Kabupaten &amp; Juara Harapan
                                6 tingkat Provinsi tahun 2026
                            </li>
                        </ul>
                    </article>
                </div>
            </PageSection>
        </section>
    );
}

